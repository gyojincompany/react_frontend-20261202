import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {

  const [members, setMembers] = useState([]);

  useEffect(()=>{
    axios.get("http://localhost:8080/api/members/list")
      .then((res) => {
        console.log(res.data);
        setMembers(res.data); //res.data->스프링부트 백엔드에서 보내준 모든 회원리스트
      })
      .catch((err)=> {
        console.log(err);
      })
  },[]);

  return (
    <div className="App">
      <h1>회원 목록</h1>
      <table border="1">
        <thead>
          <tr>
            <th>번호</th>
            <th>이름</th>
            <th>이메일</th>
            <th>나이</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member)=>(
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
              <td>{member.age}</td>
            </tr>
          ))}
          
        </tbody>
      </table>
    </div>
  );
}

export default App;
