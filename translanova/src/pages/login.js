import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import "../styles/login.css";
import login_img from '../images/login.png';

function Login() {
  const h1Ref = useRef(null);

  useEffect(() => {
    if (h1Ref.current) {
      let h1 = h1Ref.current;
      let h1Text = h1.textContent;
      let splittedText = h1Text.split("");
      let halfValue = Math.floor(splittedText.length / 2);
      let clutter = "";

      splittedText.forEach((elem, idx) => {
        let char = elem === " " ? "&nbsp;" : elem; // keep spaces visible
        if (idx < halfValue) {
          clutter += `<span class="a">${char}</span>`;
        } else {
          clutter += `<span class="b">${char}</span>`;
        }
      });

      h1.innerHTML = clutter;

      const tl = gsap.timeline();

      tl.from(h1.querySelectorAll(".a"), {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.03,
        ease: "power3.out",
      }, "start_text")

      tl.from(h1.querySelectorAll(".b"), {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: -0.03,
        ease: "power3.out",
      }, "start_text")

      tl.to(h1.querySelectorAll(".a"), {
        y: -80,
        opacity: 0,
        duration: 1,
        stagger: 0.03,
        ease: "power3.out",
      }, "end_text")

      tl.to(h1.querySelectorAll(".b"), {
        y: -80,
        opacity: 0,
        duration: 1,
        stagger: -0.03,
        ease: "power3.out",
      }, "end_text")

      tl.to(".login_pg", {
        height: 0,
        duration: 1,
        ease: "Expo.easeInOut",
      })

        .to(".login_pg2", {
          height: "100%",
          duration: 0.3,
          delay: -1.5,
          ease: "Expo.easeInOut",
        })

        .to(".login_pg2", {
          height: 0,
          duration: 0.3,
          ease: "Expo.easeInOut",
        })
    }
  }, []);

  return (
    <div className="login_main">
      <div className="login_pg">
        <h1 ref={h1Ref}>WELCOME TO TRANSLANOVA</h1>
      </div>
      <div className="login_pg2">
      </div>
      <div className="login_signup_box">
        <div className="container">
          <div className="row">
            <div className="col-lg-7">
              <img src={login_img} alt="login_img"></img>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="login_pannel d-flex flex-column">
              <h1>USER LOGIN</h1>
              <form>
                <input type="text" placeholder="Username or Email" required />
                <input type="password" placeholder="Password" required />
                <button type="submit">Login</button>
                <h4>Don't have an account? </h4>
              </form>
            </div>

            <div className="signup_pannel">

            </div>
          </div>
        </div>
      </div>
    </div>

  );
}

export default Login;
