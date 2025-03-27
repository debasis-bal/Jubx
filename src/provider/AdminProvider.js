import { useState } from "react";
import { BASE_URL } from "../constant";
import AdminContext from "../context/AdminContext/AdminContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../provider/AuthProvider";

const AdminState = (propsx) => {
  const { setToken } = useAuth();
  const [user, setUser] = useState(null);

  const [featuredInterviewers, setFeaturedInterviewers] = useState([]);
  const [totalFeaturedInterviewers, setTotalFeaturedInterviewers] = useState(0);

  const [interviewers, setInterviewers] = useState([]);

  const [totalInterviewers, setTotalInterviewers] = useState(0);

  const CreateUser = async (props) => {
    const { name, phone, email, password, is_manager } = props;

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/users/create`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name,
            phone: phone,
            email: email,
            password: password,
            image: "",
            is_manager: is_manager,
            age: 0,
            gender: "",
            address: "",
            about: "",
            user_name: null,
            last_name: "",
          }),
        });
        if (response.status === 200) {
          //const json = await response.json();
          toast.success("Registered successful");

          resolve(true);
          // navigate("/", { replace: true });
        } else {
          //console.log(response.status);
          toast.error("Couldn't create account, try again later");
          reject("Signup Failed");

          //console.log("FAILED WITH STATUS CODE " + response.status.toString());
          //  //  props.showAlert("Unknown error occurred", "danger");
        }
      } catch (error) {
        // console.log(error);
        toast.error("Couldn't create account try again later");

        reject(error);
      }
    });
  };

  const LoginUsers = async (props) => {
    const { email, password, is_manager } = props;

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/users/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
            is_manager: is_manager,
          }),
        });
        if (response.status === 200) {
          const json = await response.json();
          toast.success("Login successful");

          if (json.data.length > 0) {
            const jsonString = JSON.stringify(json.data[0]);
            localStorage.setItem("me", jsonString);
            localStorage.setItem("token", json.token);

            setToken(json.token);
            resolve(true);
          }

          // navigate("/", { replace: true });
        } else if (response.status === 403) {
          toast.error("Your access has been revoked, Contact your Admin");
          reject("Login Failed");
        } else {
          toast.error("Invalid Username or Password");
          reject("Login Failed");

          //console.log("FAILED WITH STATUS CODE " + response.status.toString());
          //  //  props.showAlert("Unknown error occurred", "danger");
        }
      } catch (error) {
        toast.error("Invalid Username or Password");

        reject(error);
      }
    });
  };

  const UpdateUser = async (props) => {
    const data = props.data;
    console.log(data);

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/users/update/candidate`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(data),
        });

        if (response.status === 200) {
          const json = await response.json();

          if (json.data.length > 0) {
            const jsonString = JSON.stringify(json.data[0]);

            localStorage.setItem("me", jsonString);
          }
          toast.success("Profile updated successfully");

          resolve(true);
        } else if (response.status === 403) {
          toast.error("Your access has been revoked, Contact your Admin");
          reject("Update Failed");
        } else {
          toast.error("Couldn't update user, Try again later");
          reject("Update Failed");
        }
      } catch (error) {
        toast.error("Couldn't update user, Try again later");
        reject(error);
      }
    });
  };

  const UpdateEmployer = async (props) => {
    const data = props.data;
    console.log(data);

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/users/update/employer`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(data),
        });

        if (response.status === 200) {
          const json = await response.json();

          if (json.data.length > 0) {
            const jsonString = JSON.stringify(json.data[0]);

            localStorage.setItem("me", jsonString);
          }
          toast.success("Profile updated successfully");

          resolve(true);
        } else if (response.status === 403) {
          toast.error("Your access has been revoked, Contact your Admin");
          reject("Update Failed");
        } else {
          toast.error("Couldn't update user, Try again later");
          reject("Update Failed");
        }
      } catch (error) {
        toast.error("Couldn't update user, Try again later");
        reject(error);
      }
    });
  };

  const UpdateInterviewer = async (props) => {
    const data = props.data;
    console.log(data);

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/users/update/interviewer`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(data),
        });

        if (response.status === 200) {
          const json = await response.json();

          if (json.data.length > 0) {
            const jsonString = JSON.stringify(json.data[0]);

            localStorage.setItem("me", jsonString);
          }
          toast.success("Profile updated successfully");

          resolve(true);
        } else if (response.status === 403) {
          toast.error("Your access has been revoked, Contact your Admin");
          reject("Update Failed");
        } else {
          toast.error("Couldn't update user, Try again later");
          reject("Update Failed");
        }
      } catch (error) {
        toast.error("Couldn't update user, Try again later");
        reject(error);
      }
    });
  };

  const getAllInterviewers = async (props) => {
    const { query_string, page } = props;

    const limit = 12;
    const offset = page ? (page - 1) * limit : 0;

    const queryParams = {
      query_string: query_string,
      limit: limit,
      offset: offset,
    };

    // API Call
    // console.log(queryParams)

    try {
      const response = await fetch(
        `${BASE_URL}/users/search/interviewers/getall?${new URLSearchParams(
          queryParams
        )}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      if (response.status === 200) {
        const json = await response.json();
        // console.log(json.data)
        const parsedData = json.data.map((item) => ({
          ...item,

          languages: JSON.parse(item.languages),
          skills: JSON.parse(item.skills),
          bg_banner: JSON.parse(item.bg_banner),
        }));
 
        if (json.data.length > 0) {
          setInterviewers(parsedData);
          setTotalInterviewers(json.total);
        } else {
          setInterviewers([]);
          setTotalInterviewers(0);
        }
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        //console.log("FAILED WITH STATUS CODE " + response.status.toString());
      }
    } catch (e) {
      // console.log(e.message);
      console.log("SERVER DOWN");
    }
  };

  const getAUserByID = async (props) => {
    const { id } = props;

    try {
      const response = await fetch(`${BASE_URL}/users/resell/get/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.status === 200) {
        const json = await response.json();
        const jsonString = JSON.stringify(json.data[0]);

        localStorage.setItem("me", jsonString);
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        //console.log("FAILED WITH STATUS CODE " + response.status.toString());
      }
    } catch (e) {
      // console.log(e.message);
      console.log("SERVER DOWN");
    }
  };

  const getInterviewerById = async (props) => {
    const { id } = props;

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/users/interviewer/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        });

        if (response.status === 200) {
          const json = await response.json();
          const parsedData = json.data.map((item) => ({
            ...item,

            languages: JSON.parse(item.languages),
            skills: JSON.parse(item.skills),
            bg_banner: JSON.parse(item.bg_banner),
         
          }));

          if (json.data.length > 0) {
            setUser(parsedData[0]);
            // console.log(parsedData);
            resolve(true);
          }
        } else {
          reject(response.status.toString());

          //console.log("FAILED WITH STATUS CODE " + response.status.toString());
        }
      } catch (error) {
        // console.error(error);
        toast.error("Couldn't update user's status, Try again later");
        reject(error);
      }
    });
  };

  const getFeaturedInterviewers = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/users/featured/interviewers/getall`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      if (response.status === 200) {
        const json = await response.json();

        const parsedData = json.data.map((item) => ({
          ...item,
          bg_banner: JSON.parse(item.bg_banner),
        }));

        setFeaturedInterviewers(parsedData);
        console.log(parsedData);
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        //console.log("FAILED WITH STATUS CODE " + response.status.toString());
      }
    } catch (e) {
      // console.log(e.message);
      console.log("SERVER DOWN");
    }
  };

  // Delete bulk admins
  const deleteAdmins = async (props) => {
    const { ids, page } = props;
    console.log(ids);
    // API Call
    try {
      const response = await fetch(`${BASE_URL}/admins/bulk/delete`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ ids: ids }),
      });
      if (response.status === 200) {
        // const json = response.json();
        toast.success("Deleted successfully");
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't delete admin(s), Try again later");

        //console.log("FAILED WITH STATUS CODE " + response.status.toString());
        //  //  props.showAlert("Unknown error occurred", "danger");
      }
    } catch (e) {
      toast.error("Couldn't delete admin(s), Try again later");

      // console.log(e.message);
    }
  };

  return (
    <AdminContext.Provider
      value={{
        LoginUsers,

        CreateUser,
        UpdateUser,
        UpdateEmployer,
        UpdateInterviewer,

        deleteAdmins,

        getAllInterviewers,
        interviewers,
        totalInterviewers,

        featuredInterviewers,
        getFeaturedInterviewers,

        getInterviewerById,
        user

      }}
    >
      {propsx.children}
    </AdminContext.Provider>
  );
};
export default AdminState;
