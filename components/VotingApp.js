// components/VotingApp.js
import VotingOption from './VotingOption';

const VotingApp = ({ options }) => {
  const handleVote = (selectedOption) => {
    // Implement your voting logic here
    console.log(`Voted for option: ${selectedOption.text}`);
  };

  return (
    <div>
      <h1>Voting App</h1>
      {options.map((option) => (
        <VotingOption key={option.id} option={option} onVote={handleVote} />
      ))}
    </div>
  );
};

export default VotingApp;
