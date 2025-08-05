import { useEffect, useState } from "react";
import BoardCard from "./BoardCard";
import API from "../api/authApi";

const BoardsList = () => {

  const [userOwnedBoards, setUserOwnedBoards] = useState(null);
  const [userCollabBoards, setUserCollabBoards] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBoards = async() => {
      const token = localStorage.getItem('TOKEN');
      if(!token){
        return;
      }
      try{
        const res = await API.get('/boards/allboards', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUserOwnedBoards(res.data.userOwnedBoards);
      setUserCollabBoards(res.data.userCollabBoards);
      }catch(error){
        console.error('Failed to fetch boards:', error);
      }finally{
        setLoading(false)
      }
    }
    fetchBoards();
  }, []);

  if(loading){
    return <p className="text-center mt-8">Loading Boards..</p>
  }

  return(
    <div className="p-6 text-white">
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Your Boards</h2>
        {userOwnedBoards.length === 0 ? (
          <p className="text-gray-400">You don't own any boards yet!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {userOwnedBoards.map((board) => (
              <BoardCard key={board._id} board={board}/>
            ))}
          </div>
        )}
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">Shared With You</h2>
        {userCollabBoards.length === 0 ? (
          <p className="text-gray-400">No boards shared with you.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {userCollabBoards.map((board) => (
              <BoardCard key={board._id} board={board}/>
            ))}
          </div>
        )}
      </section>
    </div>
  )
};

export default BoardsList;