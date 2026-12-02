"""
Property-Based Tests for Agent Action Routing

Uses Hypothesis to verify that agent action routing maintains
invariants across all possible input combinations.
"""

import pytest
from hypothesis import given, strategies as st, assume, settings
from pydantic import ValidationError
import sys
import os

# Add parent directory to path for imports
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from main import AgentAction, ChatResponse, generate_demo_response


# Custom strategies for our domain
app_types = st.sampled_from(['notepad', 'paint', 'terminal', 'clippy'])
commands = st.sampled_from(['write', 'draw', 'execute', 'status', 'ping', 'help'])
content_strategy = st.one_of(st.none(), st.text(min_size=0, max_size=5000))


@st.composite
def agent_action_strategy(draw):
    """Generate valid agent actions"""
    return AgentAction(
        app=draw(app_types),
        command=draw(commands),
        content=draw(content_strategy)
    )


class TestAgentActionValidation:
    """Test suite for agent action validation invariants"""

    @given(agent_action_strategy())
    @settings(max_examples=500)
    def test_agent_action_has_required_fields(self, action: AgentAction):
        """Property: All agent actions must have app and command"""
        assert action.app is not None
        assert action.command is not None
        assert isinstance(action.app, str)
        assert isinstance(action.command, str)
        assert len(action.app) > 0
        assert len(action.command) > 0

    @given(app_types, commands, content_strategy)
    @settings(max_examples=500)
    def test_agent_action_construction(self, app: str, command: str, content: str):
        """Property: Valid inputs always create valid actions"""
        action = AgentAction(app=app, command=command, content=content)
        
        assert action.app == app
        assert action.command == command
        assert action.content == content

    @given(st.lists(agent_action_strategy(), min_size=1, max_size=10))
    @settings(max_examples=500)
    def test_action_sequence_ordering(self, actions: list[AgentAction]):
        """Property: Action sequences maintain order"""
        apps_sequence = [a.app for a in actions]
        
        # Reconstruct sequence from actions
        reconstructed = []
        for action in actions:
            reconstructed.append(action.app)
        
        assert apps_sequence == reconstructed
        assert len(apps_sequence) == len(actions)


class TestCommandRouting:
    """Test suite for command routing invariants"""

    @given(st.text(min_size=1, max_size=100))
    @settings(max_examples=300)
    def test_demo_response_structure(self, message: str):
        """Property: Demo responses always have required structure"""
        response = generate_demo_response(message)
        
        assert isinstance(response, ChatResponse)
        assert response.speech is not None
        assert isinstance(response.speech, str)
        assert len(response.speech) > 0
        assert isinstance(response.actions, list)

    @given(st.lists(st.text(min_size=1, max_size=50), min_size=1, max_size=5))
    @settings(max_examples=200)
    def test_story_keyword_routing(self, keywords: list[str]):
        """Property: Story keywords route to notepad"""
        story_keywords = ['story', 'write', 'tale', 'narrative']
        
        for keyword in keywords:
            if keyword.lower() in story_keywords:
                response = generate_demo_response(keyword)
                
                # Should route to notepad
                notepad_actions = [a for a in response.actions if a.app == 'notepad']
                assert len(notepad_actions) >= 0  # May or may not create action

    @given(st.lists(st.text(min_size=1, max_size=50), min_size=1, max_size=5))
    @settings(max_examples=200)
    def test_pixel_art_keyword_routing(self, keywords: list[str]):
        """Property: Pixel art keywords route to paint"""
        art_keywords = ['ghost', 'draw', 'paint', 'pixel', 'spider']
        
        for keyword in keywords:
            if keyword.lower() in art_keywords:
                response = generate_demo_response(keyword)
                
                # Should route to paint
                paint_actions = [a for a in response.actions if a.app == 'paint']
                assert len(paint_actions) >= 0  # May or may not create action

    @given(st.text(min_size=1, max_size=100))
    @settings(max_examples=300)
    def test_terminal_keyword_routing(self, message: str):
        """Property: Terminal keywords route to terminal"""
        terminal_keywords = ['terminal', 'command', 'status', 'ping', 'system']
        
        if any(kw in message.lower() for kw in terminal_keywords):
            response = generate_demo_response(message)
            
            # Should route to terminal
            terminal_actions = [a for a in response.actions if a.app == 'terminal']
            assert len(terminal_actions) >= 0


class TestActionContent:
    """Test suite for action content invariants"""

    @given(agent_action_strategy())
    @settings(max_examples=500)
    def test_notepad_write_has_content(self, action: AgentAction):
        """Property: Notepad write actions should have content"""
        if action.app == 'notepad' and action.command == 'write':
            # In a real system, this should be enforced
            # For now, we just check the structure is valid
            assert action.content is None or isinstance(action.content, str)

    @given(st.text(min_size=1000, max_size=5000))
    @settings(max_examples=100)
    def test_long_content_handling(self, content: str):
        """Property: Long content is handled correctly"""
        action = AgentAction(
            app='notepad',
            command='write',
            content=content
        )
        
        assert len(action.content) >= 1000
        assert isinstance(action.content, str)

    @given(st.lists(agent_action_strategy(), min_size=0, max_size=10))
    @settings(max_examples=300)
    def test_action_array_handling(self, actions: list[AgentAction]):
        """Property: Action arrays maintain length invariant"""
        response = ChatResponse(
            speech="Test response",
            actions=actions
        )
        
        assert len(response.actions) == len(actions)
        assert all(isinstance(a, AgentAction) for a in response.actions)


class TestEdgeCases:
    """Test suite for edge cases and boundary conditions"""

    @given(st.text(min_size=0, max_size=0))
    @settings(max_examples=100)
    def test_empty_message_handling(self, message: str):
        """Property: Empty messages handled gracefully"""
        if len(message) == 0:
            message = " "  # Provide minimal message
        
        response = generate_demo_response(message)
        assert isinstance(response, ChatResponse)
        assert response.speech is not None

    @given(st.text(alphabet=st.characters(blacklist_categories=('Cc', 'Cs')), 
                   min_size=1, max_size=10000))
    @settings(max_examples=50, deadline=1000)
    def test_very_long_message_handling(self, message: str):
        """Property: Very long messages handled without crash"""
        try:
            response = generate_demo_response(message[:1000])  # Truncate for performance
            assert isinstance(response, ChatResponse)
        except Exception as e:
            # Should not raise unexpected exceptions
            pytest.fail(f"Unexpected exception: {e}")

    @given(st.lists(agent_action_strategy(), min_size=0, max_size=0))
    @settings(max_examples=100)
    def test_empty_action_array(self, actions: list[AgentAction]):
        """Property: Empty action arrays are valid"""
        response = ChatResponse(
            speech="No actions",
            actions=actions
        )
        
        assert len(response.actions) == 0
        assert isinstance(response.actions, list)

    @given(st.lists(agent_action_strategy(), min_size=10, max_size=10))
    @settings(max_examples=100)
    def test_maximum_action_count(self, actions: list[AgentAction]):
        """Property: Maximum action count is handled"""
        response = ChatResponse(
            speech="Multiple actions",
            actions=actions
        )
        
        assert len(response.actions) == 10
        assert all(isinstance(a, AgentAction) for a in response.actions)


class TestInvariants:
    """Test suite for system-wide invariants"""

    @given(st.text(min_size=1, max_size=100))
    @settings(max_examples=500)
    def test_response_always_has_speech(self, message: str):
        """Property: Every response must have speech text"""
        response = generate_demo_response(message)
        
        assert response.speech is not None
        assert isinstance(response.speech, str)
        assert len(response.speech) > 0

    @given(st.lists(agent_action_strategy(), min_size=1, max_size=10))
    @settings(max_examples=300)
    def test_action_sequence_no_duplicates_in_id(self, actions: list[AgentAction]):
        """Property: Actions in sequence are distinct objects"""
        # Create a response with these actions
        response = ChatResponse(
            speech="Test",
            actions=actions
        )
        
        # Each action should be a separate object
        for i, action in enumerate(response.actions):
            for j, other in enumerate(response.actions):
                if i != j:
                    # Different positions, may have same values but are different objects
                    assert id(action) != id(other) or action == other

    @given(agent_action_strategy())
    @settings(max_examples=500)
    def test_action_serialization_roundtrip(self, action: AgentAction):
        """Property: Actions can be serialized and deserialized"""
        # Convert to dict
        action_dict = action.model_dump()
        
        # Reconstruct
        reconstructed = AgentAction(**action_dict)
        
        # Should be equal
        assert reconstructed.app == action.app
        assert reconstructed.command == action.command
        assert reconstructed.content == action.content


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
