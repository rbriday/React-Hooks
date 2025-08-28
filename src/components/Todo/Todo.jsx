

const Todo = ({todo}) => {
    console.log(todo);
    const {id, userId, title} = todo;
    
   
    
    return (
        <div className="todo">
            <h2>ID : {id} </h2>
            <h2>userId : {userId} </h2>
            <h2>Title : {title} </h2>
        </div>
    );
};

export default Todo;