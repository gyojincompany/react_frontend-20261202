import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';
import api from "./api/axios";

function App() {

  const [members, setMembers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  function onNameChange(e) {
    setName(e.target.value);
  }

  function onEmailChange(e) {
    setEmail(e.target.value);
  }

  function onAgeChange(e) {
    setAge(e.target.value);
  }

  const handleSubmit = async() => {
    try {
      const res = await axios.post("http://localhost:8080/api/members/signup",
        {
          name: name,
          email:email,
          age:Number(age)
        }
      );
      alert("회원 등록 성공!");
      console.log(res.data);

      setName("");
      setEmail("");
      setAge("");
    } catch (err) {
      alert("회원 등록 실패!");
    }
  }

  const updateMember = async () => {
    try {
      const res = await axios.put(
        "http://localhost:8080/api/members/1",
        {
          name:"이영희",
          email:"leeyounghue@abc.com",
          age:28
        }
      );
      alert("회원 수정 성공!");
    }catch(err){
      console.log(err);
    }
  };

  const deleteMember = async(id) => {
    try {
      await axios.delete(
        "http://localhost:8080/api/members/3"
      );
      alert("회원 삭제 성공!");
    }catch(err) {
      console.log(err);
    }
  };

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
      <hr />
      <h1>회원 등록</h1>
      <p>이름 : <input value={name} onChange={onNameChange} /> </p>
      <p>이메일 : <input value={email} onChange={onEmailChange} /> </p>
      <p>나이 : <input value={age} onChange={onAgeChange} /> </p>
      <button onClick={handleSubmit}>회원 등록</button>
      <hr />
      <button onClick={updateMember}>회원정보 수정</button>
      <button onClick={deleteMember}>회원삭제</button>
    </div>
  );
}

export default App;
