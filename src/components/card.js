function Card({ title, content }) {
  // This component renders a card with a title and content with tailwind CSS styling
  return (
    <div className="card bg-white rounded-lg shadow-md p-4 rounded-md w-64 h-48 hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-700">{content}</p>
    </div>
  );
}
export default Card;