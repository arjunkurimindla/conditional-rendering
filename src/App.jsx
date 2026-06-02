// import "./App.css";

// const App =() => {
//    let login=true;

//   //  let show;

//   //  if (login === true){
//   //   show="logout";
//   //  }else{
//   //   show="login";
//   //  }

//   return <div>
//     {/* {
//       login ? <button>Logout</button> : <button>Login</button>
//     } */
    
//       login && ( <button>Logout</button> )
    
//     }
//   </div>
// };
// export default App;



import "./App.css";
import { useState } from "react";

const App = () => {
  const [show, setShow] = useState(false);
  
  const click = () => {
    // if (show === true){
    //   setShow(false);
    // }else{
    //   setShow(true);
    // }
    setShow(!show);
  };
 
  return (
    <div>
      <button onClick={click}>
        {
          show ? "hide" : "show"
        }
      </button>
        {
          show && <p>This is a secert Text!!</p>
        }
      
    </div>
  );

};
export default App;
