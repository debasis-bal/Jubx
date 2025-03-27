import React, { useContext, useEffect, useRef, useState } from "react";

import messageContext from "../../context/MessageContext/MessageContext";
import { CiSearch } from "react-icons/ci";
import { IMAGE_PATH } from "../../constant";

import ErrorImage from "../../../src/assets/images/error.png"; // Path to your image file

import { IoMdArrowRoundBack } from "react-icons/io";

import { WEBSOCKET_URL } from "../../constant";

import UserImage from "../../../src/assets/images/user.png"; // Path to your image file
import TimeAgo from "../TimeAgo";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import SendIcon from "@mui/icons-material/Send";
import AddIcon from "@mui/icons-material/Add";
import { MdOpenInNew } from "react-icons/md";
import { ChevronLeft } from "lucide-react";

import io from "socket.io-client";
import ImageWithFallback from "../ImageWithFallback";

const AllMessages = () => {
  const socket = io(WEBSOCKET_URL);
  socket.on("connect", () => {
    console.log("Connected to WebSocket server");
  });
  const [showChat, setShowChat] = useState(false);

  const context = useContext(messageContext);

  const [me, setMe] = useState(JSON.parse(localStorage.getItem("me")));

  const { chatUsers, getChatUsers, getChatMessages } = context;

  const [query, setQuery] = useState("");
  const [typing_message, setTypingMessage] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const [page, setPage] = useState(1);
  const [isAvailableData, setIsAvailableData] = useState(true);

  const [isShow, setIsShow] = useState(false);

  function scrollToMessage(chatId) {
    const chatElement = document.getElementById(chatId);
    if (chatElement) {
      const scrollContainer = document.getElementById("scroll-container");
      if (scrollContainer) {
        scrollContainer.scrollTop =
          chatElement.offsetTop - scrollContainer.offsetTop;
      }
    }
  }
  // function scrollToMessage(messageId) {
  //   const messageElement = document.getElementById(messageId);
  //   if (messageElement) {
  //     messageElement.scrollIntoView({ behavior: "smooth", block: "start" });
  //   }
  // }
  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };
  const handleInputChange2 = (event) => {
    setTypingMessage(event.target.value);
  };

  const [chats, setChat] = useState([]);
  const chatListRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const handleSendMessage = (event) => {
    event.preventDefault();

    const date = new Date()
      .toLocaleString()
      .split(", ")
      .map((part, index) =>
        index === 0
          ? part.split("/").reverse().join("-")
          : part
              .split(":")
              .map((p, i) => (i === 2 ? p.padStart(2, "0") : p))
              .join(":")
      )
      .join(" ");
    if (typing_message.trim().length > 0) {
      const messagex = {
        id: selectedUser.id,

        receiver_id:
          selectedUser.agent_id === me.id
            ? selectedUser.manager_id
            : selectedUser.agent_id,
        sender_id: me.id,
        message: typing_message,
        message_type: 1,
        is_seen: 0,
        is_forwarded: 0,
        tagged_message_id: 0,
        reaction: "",
        created_at: date,
        updated_at: date,
      };
      socket.emit("personal", messagex);
      setTypingMessage("");
    }

    // event.target.reset();
  };

  const handleSelectedUser = async (user) => {
    console.log(user);
    setSelectedUser(user);
    setIsShow(true);
    setShowChat(true);

    getChatMessages({
      sender_id: user.agent_id === me.id ? user.manager_id : user.agent_id,
      receiver_id: user.agent_id !== me.id ? user.manager_id : user.agent_id,
      page: 1,
    })
      .then((data) => {
        data.length > 0 ? setChat(data.slice().reverse()) : setChat([]);
        setPage(data.length === 20 ? 2 : 1);
        setIsAvailableData(data.length === 20 ? true : false);
      })
      .catch((error) => {
        // Handle any errors that occurred during the promise execution
        setChat([]);
        // console.error('Error:', error);
      });
  };

  useEffect(() => {
    // Connect to the server

    socket.on(me.id.toString(), (message) => {
      console.log("Message received in personal channel:", message);
      // Handle the received message here

      setChat((prevChats) => [...prevChats, message]);
    });

    return () => {
      console.log("socket connection closed");
      socket.disconnect();
      // Disconnect from the server when the component unmounts
    };
  }, [selectedUser]);

  useEffect(() => {
    // Get the scrollable container
    const container = chatListRef.current?.parentNode;

    if (container) {
      const scrollHeight = container.scrollHeight; // Total scrollable height
      const scrollPosition = scrollHeight * 0.99; // 70% of the height

      container.scrollTo({
        top: scrollPosition,
        behavior: "smooth",
      });
    }
  }, [chats]);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getChatUsers({ page: 1, id: me.id });
      if (chatUsers.length > 0) {
        //  setSelectedUser(chatUsers[0]);
      }
    } else {
    }
  }, []);

  const handleErrorImage = (event) => {
    event.target.src = {ErrorImage}; // Provide a fallback error image
    event.target.onerror = null; // Prevent infinite loop in case the fallback image also fails
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // padding: 15,
      }}
      className={`${isShow ? " w-full" : ""} `}

      //className=" w-[85vw]   lg:w-[83vw]"
    >
      <div
        style={{
          flex: 1,
          
        }}
        className={`${isShow ? "hidden md:block" : ""}    `}
      >
        <div
          style={{
            boxSizing: "border-box",
            gap: 30,
          }}
          className={`${
            showChat ? "flex-col" : "flex-col md:flex-row "
          } my-5 w-ful  p-6 flex justify-between `}
        >
          <div className="mb-4 w-full">
            <h1 className="text-2xl font-bold">Welcome to chat console</h1>
            <p className="text-gray-600 text-sm max-w-lg">
              your centralized hub for managing and engaging in real-time
              conversations seamlessly.
            </p>
          </div>

          <div className="my-auto  w-full ">
            <form className="form_search" onSubmit={handleSubmit}>
              <div className="relative flex items-center">
                <CiSearch className="absolute left-3 text-gray-400" size={20} />
                <input
                  type="text"
                  required
                  placeholder="Search users"
                  value={query}
                  onChange={handleInputChange}
                  className="w-full   pl-10 pr-3   text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                />
              </div>
            </form>
          </div>
        </div>

        <div
          style={{
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
          className={` grid grid-cols-1 p-6 gap-4 ${
            showChat ? "" : "md:grid-cols-2  xl:grid-cols-3"
          }`}
        >
          {chatUsers.map((item) => (
            <div
              className="bg-gray-200 p-6"
              key={item.id}
              onClick={() => handleSelectedUser(item)}
              style={{
                color: "#000",
                fontWeight: 530,
                textAlign: "left",
                fontFamily: "Montserrat",
                fontSize: 14,
                maxLines: 1,
                // minWidth:"",
                borderRadius: 10,

                // backgroundColor: "black",
                // borderRadius: 10 /* Adjust border radius as needed */,
                //border: ".5px solid rgb(194, 190, 190)",
              }}
            >
              <div
                style={{
                  display: "flex",

                  alignItems: "flex-start",
                  justifyContent: "flex-start",
                }}
              >
                <div
                  style={{
                    marginLeft: 5,
                    marginRight: 5,
                    height: "6vh",
                    width: "6vh",

                    // // paddingTop: 10,
                  }}
                >
                  <img
                    style={{
                      height: "6vh",
                      width: "6vh",
                      borderRadius: "3vh" /* Adjust border radius as needed */,
                      border: ".5px solid rgb(194, 190, 190)",
                    }}
                    src={
                      item.manager_id === me.id
                        ? IMAGE_PATH + item.agent_image
                        : IMAGE_PATH + item.manager_image
                    }
                   
                    alt="error"

                    //onError={handleErrorImage}
                  />
                </div>
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    justifyContent: "flex-start",
                  }}
                >
                  <div
                    style={{
                      marginLeft: 10,
                      maxLines: 1,
                      fontWeight: "600",
                      display: "inline-block",
                      whiteSpace: "nowrap",
                      // backgroundColor: "black",
                      overflow: "hidden",
                    }}
                  >
                    {item.manager_id === me.id
                      ? item.agent_name
                      : item.manager_name}
                    {`(${
                      item.manager_id === me.id
                        ? item.agent_type === 0
                          ? "Candidate"
                          : item.agent_type === 1
                          ? "Employer"
                          : "Interviewer"
                        : item.manager_type === 0
                        ? "Candidate"
                        : item.manager_type === 1
                        ? "Employer"
                        : "Interviewer"
                    })`}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      width: "100%",
                      paddingRight: 10,
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        marginLeft: 10,
                        maxLines: 1,

                        display: "inline-block",
                        whiteSpace: "nowrap",
                        // backgroundColor: "black",
                        overflow: "hidden",
                      }}
                    >
                      {item.last_msg ===null ? "Say Hii"
                        : item.last_msg.slice(0, 40) +
                          (item.last_msg.length > 40 ? "..." : "")}
                    </div>
                    <TimeAgo timestamp={item.updated_at} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showChat ? (
        <div
          style={{
            flex: 1.5,
            // backgroundColor:"black"
          }}

         >
          {/* <div
            style={{
              display: "flex",
              height: "10vh",

              alignItems: "center",
              justifyContent: "start",
            }}
            className="fixed top-0 w-full  p-4 bg-white"
          >
            <IconButton onClick={() => setShowChat(false)}>
              <ChevronLeft />
            </IconButton>
            <div
              style={{
                marginLeft: 5,
                marginRight: 5,
                marginBottom: 5,
                height: "6vh",
                width: "6vh",

                // // paddingTop: 10,
              }}
            >
              <img
                style={{
                  height: "6vh",
                  width: "6vh",
                  borderRadius: "3vh",
                  border: ".5px solid rgb(194, 190, 190)",
                }}
                src={
                  selectedUser !== null && selectedUser.image !== ""
                    ? IMAGE_PATH + selectedUser.image
                    : UserImage
                }
                alt="error"

                // onError={handleErrorImage}
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <div
                style={{
                  marginLeft: 10,
                  maxLines: 1,
                  fontFamily: "sans-serif",
                  fontWeight: "600",
                  display: "inline-block",
                  whiteSpace: "nowrap",
                  //backgroundColor: "black",
                  overflow: "hidden",
                }}
              >
                {selectedUser !== null ? selectedUser.name : ""}
              </div>
              <div
                style={{
                  marginLeft: 10,
                  maxLines: 1,
                  fontFamily: "sans-serif",

                  display: "inline-block",
                  whiteSpace: "nowrap",
                  // backgroundColor: "black",
                  overflow: "hidden",
                }}
              >
                {selectedUser !== null ? (
                  <TimeAgo timestamp={selectedUser.updated_at} />
                ) : null}
              </div>
            </div>
          </div> */}

          <div
            id="scroll-container"
            style={{
              height: "80vh",
              display: "flex",
              flexGrow: 1,

              padding: 8,
              flexDirection: "column",
              // backgroundColor: "#f5f4f9",
              //  color: "black",

              overflowY: "auto",
              overflowX: "hidden", // Prevents horizontal scrolling
            }}
            className="bg-red"
          >
            {chats.map((chat, index) => (
              <div
                id={chat.id}
                key={index}
                style={{
                  // display: "grid",
                  padding: 7,
                  marginBottom: 10,
                  borderRadius: 10,
                  // flexDirection: "column",
                  textAlign: chat.sender_id === me.id ? "right" : "left",
                  maxWidth: "100%",
                  // Align messages to start by default
                  margin: "5px",
                  fontSize: 12,
                  marginLeft: chat.sender_id === me.id ? "20vw" : "0vw",
                  marginRight: chat.sender_id === me.id ? "0vw" : "20vw",
                  alignSelf:
                    chat.sender_id === me.id ? "flex-end" : "flex-start",
                  backgroundColor:
                    chat.message.length === 0
                      ? "red"
                      : chat.sender_id === me.id
                      ? "black"
                      : "#eae5f5",
                }}
              >
                {chat.message_type === 1 ? (
                  <div
                    style={{
                      fontSize: 16,
                      wordBreak: "break-all",
                      color: chat.sender_id === me.id ? "white" : "#26272b",
                      fontFamily: "sans-serif",

                      textAlign: "left",

                      // backgroundColor: "black",
                      // maxWidth:"30vw",
                    }}
                  >
                    {chat.message.length > 0
                      ? chat.message
                      : "This message was deleted"}
                    {chat.tagged_message_id !== 0 ? (
                      <IconButton
                        aria-label="send"
                        onClick={() => scrollToMessage(chat.tagged_message_id)}
                      >
                        <MdOpenInNew />
                      </IconButton>
                    ) : null}
                  </div>
                ) : chat.message_type === 2 ? (
                  <div
                    style={{
                      // backgroundColor:"black",
                      height: chat.message === "" ? "3vh" : "44vh",
                      //width: "40vh",
                    }}
                  >
                    {chat.message === "" ? (
                      <h6>This image was deleted</h6>
                    ) : (
                      <img
                        style={{
                          // backgroundColor:"black",
                          height: "40vh",
                          // width: "40vh",
                          marginBottom: 10,
                        }}
                        src={
                          chat.message === ""
                            ? ErrorImage
                            : IMAGE_PATH + chat.message
                        }
                        alt="Error"

                        // onError={handleErrorImage}
                      />
                    )}

                    {chat.message === "" ? null : (
                      <a href={IMAGE_PATH + chat.message} target="_blank">
                        {IMAGE_PATH + chat.message}
                      </a>
                    )}
                  </div>
                ) : chat.message_type === 3 ? (
                  <div
                    style={{
                      // maxWidth: "30vw",
                      fontSize: 16,
                      wordBreak: "break-all",
                      color: chat.sender_id === me.id ? "white" : "#26272b",
                      fontFamily: "sans-serif",

                      textAlign: "left",
                      //  backgroundColor: "black",
                      // maxWidth:"30vw",
                    }}
                  >
                    {chat.message === "" ? (
                      <h6>This image was deleted</h6>
                    ) : (
                      <a href={IMAGE_PATH + chat.message} target="_blank">
                        {IMAGE_PATH + chat.message}
                      </a>
                    )}
                  </div>
                ) : null}

                <div
                  style={{
                    marginTop: 10,
                    fontSize: 12,
                    wordBreak: "break-all",
                    color: chat.sender_id === me.id ? "white" : "#26272b",
                  }}
                >
                  <TimeAgo timestamp={chat.updated_at} />
                </div>
              </div>
            ))}
            <div ref={chatListRef}></div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignContent: "center",
              marginLeft: 10,
              width: "100%",
              //backgroundColor: "black",

              padding: "8px",
            }}
          >
            <form
              onSubmit={handleSendMessage}
              style={{ display: "flex", flex: 1 }}
            >
              <IconButton aria-label="add media" edge="start">
                <AddIcon />
              </IconButton>
              <TextField
                style={{
                  flex: 1,
                }}
                name="message"
                placeholder="Type your message"
                value={typing_message}
                onChange={handleInputChange2}
                // label="Type a message"
                variant="outlined"
                fullWidth
              />

              <IconButton aria-label="send" onClick={handleSendMessage}>
                <SendIcon />
              </IconButton>
            </form>
          </div>
        </div>
      ) : null}

      {/* <div style={{ display: "flex", fontFamily: "Poppins, sans-serif" }}>
        <div className="h-[100vh] ">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",

              height: 40,
              marginLeft: "10px",
              marginRight: "20px",
              // backgroundColor:"black"
            }}
          >
            <label style={{ fontSize: "18px", fontWeight: 500 }}>
              All Users
            </label>
          </div>

          <form
            className="form_search"
            onSubmit={handleSubmit}
            style={{
              marginLeft: 10,
              marginRight: 30,
            }}
          >
            <input
              className="serach_asset"
              variant="outlined"
              placeholder="Search users..."
              value={query}
              onChange={handleInputChange}
              style={{
                width: "100%",
                borderRadius: 5,
              }}
              InputProps={{
                startAdornment: (
                  <IconButton type="submit" edge="start">
                    <CiSearch />
                  </IconButton>
                ),
                style: {
                  width: "100%",
                  border: "none", // Remove any default border
                  outline: "none", // Remove any default outline
                  boxShadow: "none",

                  height: "32px",
                },
              }}
            />
          </form>
          <div
            style={{
              // height: "86vh",
              //maxWidth: "25vw",
              minWidth: "20vw",
              overflowY: "auto",
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              marginBottom: 10,
              marginTop: 20,
              //backgroundColor:"black"
            }}
          >
            {chatUsers.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelectedUser(item)}
                style={{
                  color: "#000",
                  fontWeight: 530,
                  textAlign: "left",
                  fontFamily: "Montserrat",
                  fontSize: 14,
                  maxLines: 1,
                  // minWidth:"",
                  // backgroundColor: "black",
                  // borderRadius: 10  
                  //border: ".5px solid rgb(194, 190, 190)",
                  padding: 5,
                  marginTop: 5,
                }}
              >
                <div
                  style={{
                    display: "flex",

                    alignItems: "flex-start",
                    justifyContent: "flex-start",
                  }}
                >
                  <div
                    style={{
                      marginLeft: 5,
                      marginRight: 5,
                      height: "6vh",
                      width: "6vh",

                      // // paddingTop: 10,
                    }}
                  >
                    <ImageWithFallback
                      style={{
                        height: "6vh",
                        width: "6vh",
                        borderRadius:
                          "3vh"  
                        border: ".5px solid rgb(194, 190, 190)",
                      }}
                      src={
                        item.manager_id === me.id && item.agent_image !== ""
                          ? IMAGE_PATH + item.agent_image
                          : IMAGE_PATH + item.manager_image
                      }
                      alt="error"
                      fallbackSrc={UserImage}

                      // onError={handleErrorImage}
                    />
                  </div>
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      justifyContent: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        marginLeft: 10,
                        maxLines: 1,
                        fontWeight: "600",
                        display: "inline-block",
                        whiteSpace: "nowrap",
                        // backgroundColor: "black",
                        overflow: "hidden",
                      }}
                    >
                      {item.manager_id === me.id
                        ? item.agent_name
                        : item.manager_name }
                        {`(${item.manager_id === me.id ? (item.agent_type===0? "Candidate":item.agent_type===1?"Employer":"Interviewer") : (item.manager_type===0? "Candidate":item.manager_type===1?"Employer":"Interviewer")})`}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        width: "100%",
                        paddingRight: 10,
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          marginLeft: 10,
                          maxLines: 1,

                          display: "inline-block",
                          whiteSpace: "nowrap",
                          // backgroundColor: "black",
                          overflow: "hidden",
                        }}
                      >
                        {item.last_msg === "" ? "Say Hii" : item.last_msg}
                      </div>
                      <TimeAgo timestamp={item.updated_at} />
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    height: ".5px",
                    backgroundColor: "lightgrey",
                    marginTop: 5,
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div
            style={
              {
                // minWidth: "50vw",
                // maxWidth: "50vw",
              }
            }
          >
            <div
              style={{
                display: "flex",
                margin: 10,
                paddingBottom: 5,
                borderBottom: "2px solid #9379B8",

                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
          

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "flex-start",
                }}
              >
                <div
                  style={{
                    marginLeft: 10,
                    maxLines: 1,
                    fontFamily: "sans-serif",
                    fontWeight: "600",
                    display: "inline-block",
                    whiteSpace: "nowrap",
                    //backgroundColor: "black",
                    overflow: "hidden",
                  }}
                >
                  {selectedUser !== null ? selectedUser.name : ""}
                </div>
                <div
                  style={{
                    marginLeft: 10,
                    maxLines: 1,
                    fontFamily: "sans-serif",

                    display: "inline-block",
                    whiteSpace: "nowrap",
                    // backgroundColor: "black",
                    overflow: "hidden",
                  }}
                >
                  {selectedUser !== null ? (
                    <TimeAgo timestamp={selectedUser.updated_at} />
                  ) : null}
                </div>
              </div>
            </div>

            <div
              id="scroll-container"
              style={{
                maxHeight: "64vh",
                minHeight: "64vh",
                display: "flex",

                flexDirection: "column",
                backgroundColor: "#f5f4f9",
                //  color: "black",

                overflowY: "auto",
                padding: 10,
              }}
            >
              {chats.map((chat, index) => (
                <div
                  id={chat.id}
                  key={index}
                  style={{
                    // display: "grid",
                    padding: 7,
                    marginBottom: 10,
                    borderRadius: 10,
                    // flexDirection: "column",
                    textAlign: chat.sender_id === me.id ? "right" : "left",
                    maxWidth: "100%",
                    // Align messages to start by default
                    margin: "5px",
                    fontFamily: "Montserrat",
                    fontSize: 12,
                    marginLeft: chat.sender_id === me.id ? "30vw" : "0vw",
                    marginRight: chat.sender_id === me.id ? "0vw" : "30vw",
                    alignSelf:
                      chat.sender_id === me.id ? "flex-end" : "flex-start",
                    backgroundColor:
                      chat.message.length === 0
                        ? "red"
                        : chat.sender_id === me.id
                        ? "black"
                        : "#eae5f5",
                  }}
                >
                  {chat.message_type === 1 ? (
                    <div
                      style={{
                        fontSize: 16,
                        wordBreak: "break-all",
                        color: chat.sender_id === me.id ? "white" : "#26272b",
                        fontFamily: "sans-serif",
                        textAlign: "left",
                        //  backgroundColor: "black",
                        // maxWidth:"30vw",
                      }}
                    >
                      {chat.message.length > 0
                        ? chat.message
                        : "This message was deleted"}
                      {chat.tagged_message_id !== 0 ? (
                        <IconButton
                          aria-label="send"
                          onClick={() =>
                            scrollToMessage(chat.tagged_message_id)
                          }
                        >
                          <MdOpenInNew />
                        </IconButton>
                      ) : null}
                    </div>
                  ) : chat.message_type === 2 ? (
                    <div
                      style={{
                        // backgroundColor:"black",
                        height: chat.message === "" ? "3vh" : "44vh",
                        width: "40vh",
                      }}
                    >
                      {chat.message === "" ? (
                        <h6>This image was deleted</h6>
                      ) : (
                        <img
                          style={{
                            // backgroundColor:"black",
                            height: "40vh",
                            width: "40vh",
                            marginBottom: 10,
                          }}
                          src={
                            chat.message === ""
                              ? ErrorImage
                              : IMAGE_PATH + chat.message
                          }
                          alt="Error"

                          // onError={handleErrorImage}
                        />
                      )}

                      {chat.message === "" ? null : (
                        <a href={IMAGE_PATH + chat.message} target="_blank">
                          {IMAGE_PATH + chat.message}
                        </a>
                      )}
                    </div>
                  ) : chat.message_type === 3 ? (
                    <div
                      style={{
                        maxWidth: "30vw",
                        fontSize: 16,
                        wordBreak: "break-all",
                        color: chat.sender_id === me.id ? "white" : "#26272b",
                        fontFamily: "sans-serif",

                        textAlign: "left",
                        //  backgroundColor: "black",
                        // maxWidth:"30vw",
                      }}
                    >
                      {chat.message === "" ? (
                        <h6>This image was deleted</h6>
                      ) : (
                        <a href={IMAGE_PATH + chat.message} target="_blank">
                          {IMAGE_PATH + chat.message}
                        </a>
                      )}
                    </div>
                  ) : null}

                  <div
                    style={{
                      maxWidth: "30vw",
                      marginTop: 10,
                      fontSize: 12,
                      wordBreak: "break-all",
                      color: chat.sender_id === me.id ? "white" : "#26272b",
                    }}
                  >
                    <TimeAgo timestamp={chat.updated_at} />
                  </div>
                </div>
              ))}
              <div ref={chatListRef}></div>
            
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignContent: "center",
                marginLeft: 10,
                width: "100%",
                //maxWidth: "45vw",
              }}
            >
              <IconButton aria-label="add media" edge="start">
                <AddIcon />
              </IconButton>
              <form
                onSubmit={handleSendMessage}
                style={{ display: "flex", flex: 1 }}
              >
                <div style={{ flex: 1 }}>
                  <TextField
                    name="message"
                    placeholder="Type your message"
                    value={typing_message}
                    onChange={handleInputChange2}
                    variant="outlined"
                    fullWidth
                  />
                </div>

                <div
                  style={{
                    marginLeft: 5,
                    borderRadius: 5,
                    width: 60,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#9379b8",
                    color: "white",
                  }}
                >
                  <IconButton aria-label="send" onClick={handleSendMessage}>
                    <SendIcon style={{ color: "white" }} />
                  </IconButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default AllMessages;
