import React, { useRef, useState } from "react";
import contactStyle from "../styles/Contact.module.css";
import { Mail } from "lucide-react";
import { ArrowRight } from "lucide-react";
import axiosComents from "../configs/comentsAxios.config";
import { useEffect } from "react";
import { log } from "firebase/firestore/lite/pipelines";
import Loading from "./Loading";
import { div, h3 } from "framer-motion/client";
import SendingLoading from "./SendingLoading";

const Contact = () => {
  const [coments, setComents] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getComents() {
      try {
        const apiRes = await axiosComents.get("/data").then((res) => {
          setComents(res.data);
        });
      } catch (err) {
        setError("Failed to fetch coments");
      } finally {
        setLoading(false);
      }
    }

    getComents();
  }, []);

  const [information, setInformation] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formError , setFormError] = useState(null)
  const [sending , setSending] = useState(false) 

  const valueHandler = (e) => {
    const { name, value } = e.target;
    setInformation({ ...information, [name]: value });
  };

  const submitHandler = async (e) => {
    e.preventDefault()

    if (
      !information.name.trim() ||
      !information.email.trim() ||
      !information.message.trim()
    ) {
      setFormError("Please enter all inputs")
      return
    }

    setFormError(null)
    setSending(true)
    
    try {
      const response = await axiosComents.post("/data" , information);

      setInformation({
        name : "" ,
        email : "" , 
        subject : "" ,
        message : ""
      })
    } catch {
      setFormError("Failed to send message")
    } finally {
      setSending(false)
    }
  } 

  const commentsRef = useRef(null)

  useEffect(() => {
  if (!loading && !error && commentsRef.current) {
    commentsRef.current.scrollTop =
      commentsRef.current.scrollHeight;
  }
}, [loading, error, coments]);
  

  return (
    <div className={contactStyle.container}>
      <div className={contactStyle.inputsTitle}>
        <div className={contactStyle.title}>
          <div>
            <span>GET IN TOUCH</span>
            <h1>Let's work together</h1>
          </div>
          <p>
            I'm open to UI/UX and frontend missions, short or long-term. Landing
            page, full product redesign, or just a second pair of eyes — let's
            talk.
          </p>

          <ul>
            <li>
              <i className="bi bi-envelope"></i>
              ehsanvv19@gmail.com
            </li>
            <li>
              <i className="bi bi-linkedin"></i>
              linkedin.com/in/ehsan-dev
            </li>
            <li>
              <i className="bi bi-github"></i>
              github.com/ehsan-dev
            </li>
          </ul>
        </div>

        <form className={contactStyle.inputs} onSubmit={submitHandler}>
            <div>
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={information.name}
              onChange={valueHandler}
              placeholder="Jane Smith"
            />
          </div>
          <div>
            <label>Email *</label>
            <input
              type="email"
              name="email"
              id="email"
              value={information.email}
              onChange={valueHandler}
              placeholder="Jane@gmail.com"
            />
          </div>
          <div>
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={information.subject}
              onChange={valueHandler}
              placeholder="Project inquiry"
            />
          </div>
          <div>
            <label>Message *</label>
            <textarea
              name="message"
              value={information.message}
              onChange={valueHandler}
              id="message"
              rows={3}
              placeholder="Tell me about your project..."
            ></textarea>
          </div>
          <button type="submit" >
            Send message <ArrowRight />
          </button>
          <div className="flex justify-center items-center text-red-600 ">
            {formError ? <h3>{formError}</h3> : sending ? <SendingLoading/> : ""}
          </div>
        </form>
      </div>

      <div className={contactStyle.coments}>
        <h1>Comments</h1>

        <div className={contactStyle.comentSection} ref={commentsRef}>
          {loading ? (
            <Loading />
          ) : error ? (
            <h3>{error}</h3>
          ) : (
            <ul>
              {coments.map((coment) => (
                <li key={coment.id}>
                  <h5>{coment.name}</h5>
                  <p>{coment.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
