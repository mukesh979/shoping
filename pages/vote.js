import VotingApp from '../components/VotingApp';

const options = [
  { id: 1, text: 'Option 1' },
  { id: 2, text: 'Option 2' },
  { id: 3, text: 'Option 3' },
];

const Vote = () => {
    return (
      <div>
        <VotingApp options={options} />
      </div>
    );
  };
  
  export default Vote;