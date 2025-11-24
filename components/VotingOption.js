// components/VotingOption.js
import { useState } from 'react';

const VotingOption = ({ option, onVote }) => {
  const [voted, setVoted] = useState(false);

  const handleVote = () => {
    if (!voted) {
      onVote(option);
      setVoted(true);
    }
  };

  return (
    <div>
      <p>{option.text}</p>
      <button onClick={handleVote} disabled={voted}>
        {voted ? 'Voted' : 'Vote'}
      </button>
    </div>
  );
};

export default VotingOption;
