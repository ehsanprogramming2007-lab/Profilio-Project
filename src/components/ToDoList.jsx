import React, { useEffect, useState } from "react";
import toDoStyle from "../styles/ToDoList.module.css";
import { data } from "react-router-dom";
import { Trash } from "lucide-react"

const ToDoList = () => {

  const [toDo , setToDo] = useState({
    subject : "" ,
    description : ""
  })
  const [error , setError] = useState(null)

  const [toDoList , setToDoList] = useState(() => {
    const saved = localStorage.getItem("toDos");

    return saved ? JSON.parse(saved) : []
  })

  const valueHandler = (e) => {
    const {value , name} = e.target;
    setToDo({...toDo , [name] : value})
  }

  const addToDoHandler = (e) => {
    e.preventDefault()

    if (toDo.subject != "") {
      setToDoList([...toDoList , toDo])
      setToDo({
        subject : '',
        description : ''
      })
    } else {
      setError("Please write something")
    }
  }

  // فیلتر دوتا ورودی میگیره خود ایتم و شماره ایتم در ارایه و وقتی اینجا نوشتیم _ یعنی خود ایتم مهم نیست و فقط شمارش مهمه
  const deleteHandler = (indexToDelete) => {
      setToDoList(toDoList.filter((_, index) => index !== indexToDelete))
  }

  useEffect(() => {
    localStorage.setItem("toDos" , JSON.stringify(toDoList))
  } , [toDoList])

  return (
    <div className={toDoStyle.container}>
      {/* <div className={toDoStyle.savedContent}></div> */}

      <div className={toDoStyle.addingToDo}>
        <h1>To Do List</h1>

        <div className={toDoStyle.toDos}>
          {toDoList.map((toDo , index) => (
            <div key={index} className={toDoStyle.toDoItem}>
              <h3>{toDo.subject}</h3>
              <p>{toDo.description}</p>
              <Trash 
              size={30}
              className="cursor-pointer hover:animate-bounce"
              onClick={() => deleteHandler(index)} />
            </div>
          ))}
        </div>
      </div>

      <form>

          <div className={toDoStyle.subjectDiv}>
            <label>Subject :</label>

            <input 
            type="text"
            name="subject"
            value={toDo.subject}
            onChange={valueHandler}
            placeholder="Write Your Subject . . ." />
          </div>

          <div className={toDoStyle.descriptionDiv}>
            <label>Description :</label>

            <textarea 
            name="description" 
            id="description"
            value={toDo.description}
            onChange={valueHandler}
            rows={3} 
            placeholder="Write Your To Do . . ."></textarea>
          </div>

          <button type="submit"
          className={toDoStyle.submitBtn} 
          onClick={addToDoHandler}>Add To Do</button>

        </form>
    </div>
  );
};

export default ToDoList;
