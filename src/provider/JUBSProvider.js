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

          console.log(parsedData);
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
    console.log(
      `${BASE_URL}/jubs/search/getall?${new URLSearchParams(queryParams)}`
    );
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

          console.log(parsedData);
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
    console.log(mid)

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

  const getJobById = async (props) => {
    const { id } = props;

    try {
      const response = await fetch(`${BASE_URL}/jubs/get/${id}`, {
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

          official_notification: JSON.parse(item.official_notification),
          skills: JSON.parse(item.skills),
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

  const addJub = async (props) => {
    const { data } = props;

    // console.log("xxxxxxxxxxxxxxx")

    console.log(data);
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
        toast.success("Asset Created successfully");
      } else if (response.status === 403) {
        toast.error("Your access has been revoked, Contact your Admin");
      } else {
        toast.error("Couldn't Add asset, Try again later");
      }
    } catch (e) {
      toast.error("Couldn't Add asset, Try again later");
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

    const registerLead = async (props) => {
      const { name, phone, email, message,uid} = props;
  
      try {
        const response = await fetch(`${BASE_URL}/lead/jubs/create`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            uid: uid,
            name:name,
            phone: phone,
            email: email,
            message:message,
            status: 1,
            lead_type: 1,
            is_public: 0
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

        getJOBS,
        jobsx,
        totalJobs,

        getAllEmployerJOBS,
        jobsEmployer,
        totalJobsEmployer,

        getAllJOBS,

        getJobById,
        job,

        addJub,
        deleteJubs,
        UpdateJub,

        registerLead
      }}
    >
      {propsx.children}
    </JubsContext.Provider>
  );
};
export default JubsState;
