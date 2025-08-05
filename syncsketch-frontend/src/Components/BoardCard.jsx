import { useNavigate } from "react-router-dom";

const BoardCard = ({board}) => {

  const navigate = useNavigate();

  return(
    <div className="bg-[#1E293B] hover:bg-[#334155] transition-all border border-gray-700 rounded-lg p-6 cursor-pointer shadow-md hover:shadow-lg" onClick={() => navigate(`/board/${board._id}`)}>
      <h2 className="text-lg font-semibold">{board.boardName}</h2>
      <p className="text-sm text-gray-400 mt-1">Created by {board.owner}</p>
    </div>
  )
};

export default BoardCard;