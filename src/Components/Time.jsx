// import React,{useEffect,useState,useRef} from "react";



// const Time = () => {

// const refresh = () => {
//     window.location.reload()
// }
//     const date = new Date();
//     const showTime = date.getHours() 
//         + ':' + date.getMinutes() 
//         + ":" + date.getSeconds();


//         const Ref = useRef(null);

//         // The state for our timer
//         const [timer, setTimer] = useState("00:00:00");

//         const getTimeRemaining = (e) => {
//             const total =
//                 Date.parse(e) - Date.parse(new Date());
//             const seconds = Math.floor((total / 1000) % 60);
//             const minutes = Math.floor(
//                 (total / 1000 / 60) % 60
//             );
//             const hours = Math.floor(
//                 (total / 1000 / 60 / 60) % 24
//             );
//             return {
//                 total,
//                 hours,
//                 minutes,
//                 seconds,
//             };
//         };

//         const startTimer = (e) => {
//             let { total, hours, minutes, seconds } =
//                 getTimeRemaining(e);
//             if (total >= 0) {
//                 // update the timer
//                 // check if less than 10 then we need to
//                 // add '0' at the beginning of the variable
//                 setTimer(
//                     (hours > 9 ? hours : "0" + hours) +
//                     ":" +
//                     (minutes > 9
//                         ? minutes
//                         : "0" + minutes) +
//                     ":" +
//                     (seconds > 9 ? seconds : "0" + seconds)
//                 );
//             }
//         };

//         const clearTimer = (e) => {
//             // If you adjust it you should also need to
//             // adjust the Endtime formula we are about
//             // to code next
//             setTimer("00:00:10");

//             // If you try to remove this line the
//             // updating of timer Variable will be
//             // after 1000ms or 1sec
//             if (Ref.current) clearInterval(Ref.current);
//             const id = setInterval(() => {
//                 startTimer(e);
//             }, 1000);
//             Ref.current = id;
//         };

//         const getDeadTime = () => {
//             let deadline = new Date();

//             // This is where you need to adjust if
//             // you entend to add more time
//             deadline.setSeconds(deadline.getSeconds() + 10);
//             return deadline;
//         };

//         // We can use useEffect so that when the component
//         // mount the timer will start as soon as possible

//         // We put empty array to act as componentDid
//         // mount only
//         useEffect(() => {
//             clearTimer(getDeadTime());
//         }, []);

//         // Another way to call the clearTimer() to start
//         // the countdown is via action event from the
//         // button first we create function to be called
//         // by the button
//         const onClickReset = () => {
//             clearTimer(getDeadTime());
//         };






//     return(
//         <div id="div1">
//          <nav>{showTime}</nav>
//          <button onClick={refresh}>Refresh</button>
//          <h2>{timer}</h2>
//             <button onClick={onClickReset}>Reset</button>
//         </div>
//     )




// }
// export default Time;
















//


// import React, { useEffect, useState, useRef } from "react";

// const Time = () => {
//     const refresh = () => {
//         window.location.reload();
//     };

//     const date = new Date();
//     const showTime = date.getHours() + ':' + date.getMinutes() + ":" + date.getSeconds();

//     const Ref = useRef(null);

//     // The state for our timer
//     const [timer, setTimer] = useState("00:00:00");

//     // Modified startTimer function
//     const startTimer = () => {
//         let [hours, minutes, seconds] = timer.split(":").map(Number);
//         seconds += 1;
//         if (seconds === 60) {
//             seconds = 0;
//             minutes += 1;
//         }
//         if (minutes === 60) {
//             minutes = 0;
//             hours += 1;
//         }
//         setTimer(
//             (hours > 9 ? hours : "0" + hours) +
//             ":" +
//             (minutes > 9 ? minutes : "0" + minutes) +
//             ":" +
//             (seconds > 9 ? seconds : "0" + seconds)
//         );
//     };

//     // Updated clearTimer function
//     const clearTimer = () => {
//         setTimer("00:00:00");
//         if (Ref.current) clearInterval(Ref.current);
//         const id = setInterval(() => {
//             startTimer();
//         }, 1000);
//         Ref.current = id;
//     };

//     // Updated useEffect hook
//     useEffect(() => {
//         clearTimer();
//         return () => {
//             if (Ref.current) clearInterval(Ref.current);
//         };
//     }, []);

//     const onClickReset = () => {
//         clearTimer();
//     };

//     return (
//         <div id="div1">
//             <nav>{showTime}</nav>
//             <button onClick={refresh}>Refresh</button>
//             <h2>{timer}</h2>
//             <button onClick={onClickReset}>Reset</button>
//         </div>
//     );
// };

// export default Time;



//////



// import React, { useEffect, useState, useRef } from "react";

// const Time = () => {
//     const date = new Date();
//     const showTime = date.getHours() + ':' + date.getMinutes() + ":" + date.getSeconds();

//     const Ref = useRef(null);

//     // The state for our timer
//     const [timer, setTimer] = useState("00:00:00");

//     const startTimer = () => {
//         let [hours, minutes, seconds] = timer.split(":").map(Number);
//         seconds += 1;
//         if (seconds === 60) {
//             seconds = 0;
//             minutes += 1;
//         }
//         if (minutes === 60) {
//             minutes = 0;
//             hours += 1;
//         }
//         setTimer(
//             (hours > 9 ? hours : "0" + hours) +
//             ":" +
//             (minutes > 9 ? minutes : "0" + minutes) +
//             ":" +
//             (seconds > 9 ? seconds : "0" + seconds)
//         );
//     };

//     const clearTimer = () => {
//         setTimer("00:00:00");
//         if (Ref.current) clearInterval(Ref.current);
//         const id = setInterval(() => {
//             startTimer();
//         }, 1000);
//         Ref.current = id;
//     };

//     useEffect(() => {
//         clearTimer();
//         return () => {
//             if (Ref.current) clearInterval(Ref.current);
//         };
//     }, []);

//     const onClickReset = () => {
//         clearTimer();
//     };

//     return (
//         <div id="div1">
//             <nav>{showTime}</nav>
//             <h2>{timer}</h2>
//             <button onClick={onClickReset}>Reset</button>
//         </div>
//     );
// };

// export default Time;






///


// import React, { useEffect, useState, useRef } from "react";

// const Time = () => {
//     const [showTime, setShowTime] = useState(new Date().toLocaleTimeString());
//     const Ref = useRef(null);

//     // The state for our timer
//     const [timer, setTimer] = useState("00:00:00");

//     const startTimer = () => {
//         let [hours, minutes, seconds] = timer.split(":").map(Number);
//         seconds += 1;
//         if (seconds === 60) {
//             seconds = 0;
//             minutes += 1;
//         }
//         if (minutes === 60) {
//             minutes = 0;
//             hours += 1;
//         }
//         setTimer(
//             (hours > 9 ? hours : "0" + hours) +
//             ":" +
//             (minutes > 9 ? minutes : "0" + minutes) +
//             ":" +
//             (seconds > 9 ? seconds : "0" + seconds)
//         );
//     };

//     const clearTimer = () => {
//         setTimer("00:00:00");
//         if (Ref.current) clearInterval(Ref.current);
//         const id = setInterval(() => {
//             startTimer();
//         }, 1000);
//         Ref.current = id;
//     };

//     useEffect(() => {
//         clearTimer();
//         const timeInterval = setInterval(() => {
//             setShowTime(new Date().toLocaleTimeString());
//         }, 1000);
//         return () => {
//             if (Ref.current) clearInterval(Ref.current);
//             clearInterval(timeInterval);
//         };
//     }, []);

//     const onClickReset = () => {
//         clearTimer();
//     };

//     return (
//         <div id="div1">
//             <nav>{showTime}</nav>
//             <h2>{timer}</h2>
//             <button onClick={onClickReset}>Reset</button>
//         </div>
//     );
// };

// export default Time;




/////



import React, { useEffect, useState, useRef } from "react";
import "./Timer.css"
import { useNavigate } from "react-router-dom";

const Time = () => {
    const [showTime, setShowTime] = useState(new Date().toLocaleTimeString());
    const Ref = useRef(null);

    const [timer, setTimer] = useState("00:00:00");

    const navigate = useNavigate();

    const startTimer = () => {
        setTimer(prevTimer => {
            let [hours, minutes, seconds] = prevTimer.split(":").map(Number);
            seconds += 1;
            if (seconds === 60) {
                seconds = 0;
                minutes += 1;
            }
            if (minutes === 60) {
                minutes = 0;
                hours += 1;
            }
            return (
                (hours > 9 ? hours : "0" + hours) +
                ":" +
                (minutes > 9 ? minutes : "0" + minutes) +
                ":" +
                (seconds > 9 ? seconds : "0" + seconds)
            );
        });
    };

    const clearTimer = () => {
        setTimer("00:00:00");
        if (Ref.current) clearInterval(Ref.current);
        const id = setInterval(() => {
            startTimer();
        }, 1000);
        Ref.current = id;
    };

    useEffect(() => {
        clearTimer();
        const timeInterval = setInterval(() => {
            setShowTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => {
            if (Ref.current) clearInterval(Ref.current);
            clearInterval(timeInterval);
        };
    }, []);

    const onClickReset = () => {
        clearTimer();
    };


    const logOut= () => {
        navigate("/")
    }

    return (
        <div id="div1">
            <nav id="navbar">
                {/* <ul>
                    <li>{showTime}</li>
                    <li>{timer}</li>
                </ul> */}
                <h4 id="currentTime">{showTime}</h4>
                <h4 id="countDownTimer">{timer}</h4>
                <button onClick={onClickReset} id="reset" className="but">Reset ⟳</button>
                <button onClick={logOut} className="but" id="logout">Logout ➜]</button>
            </nav>
        </div>
    );
};

export default Time;