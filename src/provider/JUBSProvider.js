import { duration } from "moment";
import { BASE_URL } from "../constant";
import JubsContext from "../context/JUBSContext/JUBSContext";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const JubsState = (propsx) => {
  const [assets, setAssets] = useState([]);
  const [totalAssets, setTotalAssets] = useState(0);
  const [jobsx, setJobs] = useState([]);
  const [job, setJob] = useState(null);

  const [totalJobs, setTotalJobs] = useState(0);
  const [asset, setAsset] = useState(null);

  const [jobsEmployer, setJobsEmployer] = useState([]);
  const [totalJobsEmployer, setTotalJobsEmployer] = useState(0);

  const [jobsFromBucket, setJobsFromBucket] = useState([]);
  const [totalJobsFromBucket, setTotalJobsFromBucket] = useState(0);

  const [appliedJobs, setAppliedJobs] = useState([]);

  const [totalAppliedJobs, setTotalAppliedJobs] = useState(0);

  const [user, setUser] = useState(null);

  const getAllJOBS = async (props) => {
    const { page } = props;

    const limit = 10;
    const offset = page ? (page - 1) * limit : 0;

    const queryParams = {
      limit: limit,
      offset: offset,
    };

    // API Call
    // console.log(queryParams)

    try {
      const response = await fetch(
        `${BASE_URL}/jubs/getallx?${new URLSearchParams(queryParams)}`,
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

          official_notification: JSON.parse(item.official_notification),
          skills: JSON.parse(item.skills),
        }));

        if (json.data.length > 0) {
          setJobs(parsedData);

          setTotalJobs(json.total);

          // console.log(parsedData);
        } else {
          setJobs([]);
          setTotalJobs(0);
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

  const getJOBS = async (props) => {
    // console.log(props)
    const {
      page,

      category,
      emp_type,
      work_mode,
      experience_level,
      city,
      state,
      job_title,
      min_pay,
      max_pay,
    } = props;

    const limit = 10;
    const offset = page ? (page - 1) * limit : 0;

    const queryParams = {
      uid: JSON.parse(localStorage.getItem("me"))
        ? JSON.parse(localStorage.getItem("me")).id
        : 0,
      category: category,
      emp_type: emp_type,
      work_mode: work_mode,
      experience_level: experience_level,
      city: city,
      state: state,
      job_title: job_title,
      min_pay: min_pay,
      max_pay: max_pay,
      limit: limit,
      offset: offset,
    };
    // console.log(
    //   `${BASE_URL}/jubs/search/getall?${new URLSearchParams(queryParams)}`
    // );
    // API Call

    try {
      const response = await fetch(
        `${BASE_URL}/jubs/search/getall?${new URLSearchParams(queryParams)}`,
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
          official_notification: JSON.parse(item.official_notification),
          skills: JSON.parse(item.skills),
          // //  property_images: JSON.parse(item.property_images),
          // cover_image: JSON.parse(item.cover_image),
        }));

        if (json.data.length > 0) {
          setJobs(parsedData);

          setTotalJobs(json.total);

          // console.log(parsedData);
        } else {
          setJobs([]);
          setTotalJobs(0);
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

  const getAppliedJobs = async (props) => {
    const { page, query_string } = props;

    const limit = 10;
    const offset = page ? (page - 1) * limit : 0;

    const queryParams = {
      uid: JSON.parse(localStorage.getItem("me"))
        ? JSON.parse(localStorage.getItem("me")).id
        : 0,
      query_string: query_string,

      limit: limit,
      offset: offset,
    };

    try {
      const response = await fetch(
        `${BASE_URL}/jubs/search/getallx?${new URLSearchParams(queryParams)}`,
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
          docs: JSON.parse(item.docs),
          skills: JSON.parse(item.skills),
        }));

        if (json.data.length > 0) {
          setAppliedJobs(parsedData);

          setTotalAppliedJobs(json.total);
        } else {
          setAppliedJobs([]);
          setTotalAppliedJobs(0);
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

  const getAppliedJobs2 = async (props) => {
    const { page, query_string } = props;

    const limit = 10;
    const offset = page ? (page - 1) * limit : 0;

    const queryParams = {
      mid: JSON.parse(localStorage.getItem("me"))
        ? JSON.parse(localStorage.getItem("me")).id
        : 0,

      query_string: query_string,
      limit: limit,
      offset: offset,
    };

    // console.log(queryParams);

    try {
      const response = await fetch(
        `${BASE_URL}/jubs/search/getally?${new URLSearchParams(queryParams)}`,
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
          docs: JSON.parse(item.docs),
          skills: JSON.parse(item.skills),
        }));

        if (json.data.length > 0) {
          setAppliedJobs(parsedData);

          setTotalAppliedJobs(json.total);
        } else {
          setAppliedJobs([]);
          setTotalAppliedJobs(0);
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

  const getAllEmployerJOBS = async (props) => {
    const { page, mid, job_title } = props;

    const limit = 12;
    const offset = page ? (page - 1) * limit : 0;

    const queryParams = {
      job_title: job_title,
      mid: mid,
      limit: limit,
      offset: offset,
    };

    // API Call
    console.log(mid);

    try {
      const response = await fetch(
        `${BASE_URL}/jubs/search/employer/get?${new URLSearchParams(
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
        const parsedData = json.data.map((item) => ({
          ...item,
          // official_notification: JSON.parse(item.official_notification),
          // skills: JSON.parse(item.skills),
        }));

        if (json.data.length > 0) {
          setJobsEmployer(parsedData);

          setTotalJobsEmployer(json.total);
        } else {
          setJobsEmployer([]);
          setTotalJobsEmployer(0);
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

  const getAllJobsOfUserFromBucket = async (props) => {
    const { page, uid } = props;

    const limit = 12;
    const offset = page ? (page - 1) * limit : 0;

    const queryParams = {
      uid: uid,
      limit: limit,
      offset: offset,
    };

    // API Call
    // console.log(uid);
    // https://api.jubs.in/api/bucket/getall?uid=10102&limit=10&offset=0
    try {
      const response = await fetch(
        `${BASE_URL}/bucket/getall?${new URLSearchParams(queryParams)}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        const json = await response.json();
        const parsedData = json.data.map((item) => ({
          ...item,
          // official_notification: JSON.parse(item.official_notification),
          // skills: JSON.parse(item.skills),
        }));

        if (json.data.length > 0) {
          setJobsFromBucket(parsedData);

          setTotalJobsFromBucket(json.total);
        } else {
          setJobsFromBucket([]);
          setTotalJobsFromBucket(0);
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

  const getJobById = async (props) => {
    const { id } = props;

    const queryParams = {
      uid: JSON.parse(localStorage.getItem("me"))
        ? JSON.parse(localStorage.getItem("me")).id
        : 0,
      id: id,
    };

    try {
      const response = await fetch(
        `${BASE_URL}/jubs/get?${new URLSearchParams(queryParams)}`,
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

          official_notification: JSON.parse(item.official_notification),
          skills: JSON.parse(item.skills),
          applicants: JSON.parse(item.applicants),
        }));

        if (json.data.length > 0) {
          setJob(parsedData[0]);
          // console.log(parsedData);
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

  const getUserById = async (props) => {
    const { id } = props;

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/users/candidate/${id}`, {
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
            qualifications_experiences: JSON.parse(
              item.qualifications_experiences
            ),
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

  const addJub = async (props) => {
    const { data } = props;

    // console.log("xxxxxxxxxxxxxxx")

    // console.log(data);
    try {
      const response = await fetch(`${BASE_URL}/jubs/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(data),
      });

      if (response.status === 200) {
        // getInventories({ page: 1 });
        toast.success("JUB Created successfully");
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't Add JUB, Try again later");
      }
    } catch (e) {
      toast.error("Couldn't Add JUB, Try again later");
    }
  };

  const applyJub = async (props) => {
    const { data, applicants } = props;

    try {
      const response = await fetch(`${BASE_URL}/jubs/create_apply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(data),
      });

      if (response.status === 200) {
        UpdateApplicantsJub({ jub_id: data.jub_id, applicants: applicants });
        toast.success("Application submitted successfully");
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't Add Application, Try again later");
      }
    } catch (e) {
      toast.error("Couldn't Add Application, Try again later");
    }
  };

  const addToBookmark = async (props) => {
    const { jub_id, page } = props;

    // console.log(jub_id);
    // console.log(
    //   JSON.parse(localStorage.getItem("me"))
    //     ? JSON.parse(localStorage.getItem("me")).id
    //     : 0
    // );
    try {
      const response = await fetch(`${BASE_URL}/bucket/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          uid: JSON.parse(localStorage.getItem("me"))
            ? JSON.parse(localStorage.getItem("me")).id
            : 0,
          jub_id: jub_id,
        }),
      });

      if (response.status === 200) {
        if (page === 0) {
          getJobById({ id: jub_id });
        } else {
          getJOBS({
            job_title: "",
            page: page,
            category: [],
            emp_type: [],
            work_mode: [],
            experience_level: [],
            city: [],
            state: [],

            min_pay: 200000,
            max_pay: 20000000,
          });
        }

        // getInventories({ page: 1 });
        toast.success("Bookmarked successfully");
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't Add Bookmark, Try again later");
      }
    } catch (e) {
      toast.error("Couldn't Add Bookmark, Try again later");
    }
  };

  const addChatUser = async (props) => {
    const { sender, receiver } = props;

    try {
      const response = await fetch(`${BASE_URL}/chat/create_chat_user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          agent_id: sender,
          manager_id: receiver,
          builder_id: 0,
          last_msg: "",
        }),
      });

      if (response.status === 200) {
        console.log("fkuc");
        toast.success(
          "Congratulations! Now you can chat with your employer directly from your account",
          {
            autoClose: 5000, // 5 seconds
            position: "top-right", // Optional: Change position
            hideProgressBar: false, // Optional: Show/Hide progress bar
            closeOnClick: true, // Optional: Close when clicked
            pauseOnHover: true, // Optional: Pause on hover
            draggable: true, // Optional: Allow dragging
          }
        );
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't Add User, Try again later");
      }
    } catch (e) {
      toast.error("Couldn't Add User, Try again later");
    }
  };

  const deleteJubs = async (props) => {
    const { ids, page } = props;
    // API Call
    try {
      const response = await fetch(`${BASE_URL}/asset/bulk/resell/delete`, {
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
        ///  getInventories({ page: page });
        toast.success("Deleted successfully");
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't delete assets, Try again later");

        ////console.log("FAILED WITH STATUS CODE " + response.status.toString());
        //  //  props.showAlert("Unknown error occurred", "danger");
      }
    } catch (e) {
      toast.error("Couldn't delete assets, Try again later");

      // //console.log(e.message);
    }
  };

  const deleteBookmark = async (props) => {
    const { bucket_id } = props;
    // API Call
    try {
      const response = await fetch(`${BASE_URL}/bucket/delete/${bucket_id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({}),
      });
      if (response.status === 200) {
        // const json = response.json();
        getAllJobsOfUserFromBucket({
          page: 1,
          uid: JSON.parse(localStorage.getItem("me"))
            ? JSON.parse(localStorage.getItem("me")).id
            : 0,
        });
        toast.success("Deleted successfully");
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't delete assets, Try again later");

        ////console.log("FAILED WITH STATUS CODE " + response.status.toString());
        //  //  props.showAlert("Unknown error occurred", "danger");
      }
    } catch (e) {
      toast.error("Couldn't delete assets, Try again later");

      // //console.log(e.message);
    }
  };

  const UpdateJub = async (props) => {
    const { id, data } = props;

    console.log(data);
    console.log(id);
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/jubs/update/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(data),
        });

        if (response.status === 200) {
          toast.success("updated successfully");

          // getInventories({ page: 1 });

          resolve(true);
        } else if (response.status === 403) {
          console.log("not1 updated");
          toast.error("Your access has been revoked, Contact your Admin");
          reject("Update Failed");
        } else {
          toast.error("Couldn't update user's status, Try again later");
          reject("Update Failed");
        }
      } catch (error) {
        // console.error(error);
        toast.error("Couldn't update user's status, Try again later");
        reject(error);
      }
    });
  };

  const UpdateApplicantsJub = async (props) => {
    const { jub_id, applicants } = props;

    const my_id = JSON.parse(localStorage.getItem("me")).id;

    const list =
      Array.isArray(applicants) && applicants.includes(my_id)
        ? applicants
        : [...(applicants || []), my_id];
    const data = {
      applicants: JSON.stringify(list),
    };

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(
          `${BASE_URL}/jubs/updateJobApplicant/${jub_id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(data),
          }
        );

        if (response.status === 200) {
          // getInventories({ page: 1 });

          resolve(true);
        } else if (response.status === 403) {
          toast.error("Your access has been revoked, Contact your Admin");
          reject("Update Failed");
        } else {
          toast.error("Couldn't update user's status, Try again later");
          reject("Update Failed");
        }
      } catch (error) {
        // console.error(error);
        toast.error("Couldn't update user's status, Try again later");
        reject(error);
      }
    });
  };

  const registerLead = async (props) => {
    const { name, phone, email, message, uid } = props;

    try {
      const response = await fetch(`${BASE_URL}/lead/jubs/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          uid: uid,
          name: name,
          phone: phone,
          email: email,
          message: message,
          status: 1,
          lead_type: 1,
          is_public: 0,
        }),
      });

      if (response.status === 200) {
        toast.success("Your Enquiry request has been sent successfully");
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't Add lead, Try again later");
      }
    } catch (e) {
      toast.error("Couldn't Add lead, Try again later");
    }
  };

  return (
    <JubsContext.Provider
      value={{
        assets,
        totalAssets,

        getAppliedJobs,
        getAppliedJobs2,

        appliedJobs,
        totalAppliedJobs,

        getJOBS,
        jobsx,
        totalJobs,

        getAllEmployerJOBS,
        jobsEmployer,
        totalJobsEmployer,

        getAllJOBS,

        getJobById,
        job,

        getUserById,
        user,

        addJub,
        deleteJubs,
        UpdateJub,

        applyJub,

        registerLead,

        getAllJobsOfUserFromBucket,
        jobsFromBucket,
        totalJobsFromBucket,

        addToBookmark,
        deleteBookmark,

        addChatUser,
      }}
    >
      {propsx.children}
    </JubsContext.Provider>
  );
};
export default JubsState;
