import { useState } from "react";
import API from "../api/authApi";

const CreateBoard = () => {

  const [boardName, setBoardName] = useState('');

  const createBoard = async () => {
    const token = localStorage.getItem('TOKEN');
    
    if(!token){
      return console.log('No token');
    }
    const res = await API.post('/boards/create', {boardName}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
    });
    setBoardName('');
    console.log(res);
  }

  return(
    <div className="mb-8 flex items-center gap-4">
      <input type="text" className="flex-1 px-4 py-2 bg-[#1E293B] text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Board Name" value={boardName} onChange={(e) => setBoardName(e.target.value)} />
      <button onClick={createBoard} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md" >Create</button>
    </div>
  )
};

export default CreateBoard;