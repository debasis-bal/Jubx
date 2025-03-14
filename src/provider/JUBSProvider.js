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

          //console.log(parsedData);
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
      property_type,
      property_status,
      property_builder,
      property_name,
      bedroom,
      bath_rooms,
      balconies,
      door_facing,
      furnishing_status,
      parking,
      city,
      is_featured,

      property_price,
    } = props;

    const limit = 12;
    const offset = page ? (page - 1) * limit : 0;

    const queryParams = {
      property_type: property_type,
      property_status: property_status,
      city: city,
      property_builder: property_builder,
      bedroom: bedroom,
      bath_rooms: bath_rooms,
      balconies: balconies,
      door_facing: door_facing,
      furnishing_status: furnishing_status,
      parking: parking,
      property_price: property_price,
      property_name: property_name,
      is_featured: is_featured,
      order_by: "property_price",
      asc_or_desc: "DESC",

      limit: limit,
      offset: offset,
    };

    // API Call

    try {
      const response = await fetch(
        `${BASE_URL}/asset/resell2cr/get?${new URLSearchParams(queryParams)}`,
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

          //  property_images: JSON.parse(item.property_images),
          cover_image: JSON.parse(item.cover_image),
        }));

        if (json.data.length > 0) {
          setAssets(parsedData);

          setTotalAssets(json.total);

          //console.log(parsedData);
        } else {
          setAssets([]);
          setTotalAssets(0);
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
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXN1bHQiOnsiaWQiOjE1LCJuYW1lIjoiU2lkaGFydGhhIG1haGFudGEiLCJwaG9uZSI6IjA4MTE0NjEzOTI3IiwiZW1haWwiOiJzaWRoYXJ0aGE3NTgwMTNAZ21haWwuY29tIiwiYWNjZXNzIjoie1wiYWNjZXNzXCI6IFt7XCJpZFwiOiAxLCBcIm5hbWVcIjogXCJHRVRcIn0sIHtcImlkXCI6IDIsIFwibmFtZVwiOiBcIlBPU1RcIn0sIHtcImlkXCI6IDMsIFwibmFtZVwiOiBcIlBBVENIXCJ9LCB7XCJpZFwiOiA0LCBcIm5hbWVcIjogXCJERUxFVEVcIn1dfSIsImltYWdlIjoiIiwiaXNfc3VwZXJfYWRtaW4iOjEsImNyZWF0ZWRfYXQiOiIyMDI0LTAzLTI5VDEyOjU4OjI4LjAwMFoiLCJ1cGRhdGVkX2F0IjoiMjAyNC0wNC0xNlQxMzoxNjoyNC4wMDBaIn0sImlhdCI6MTc0MTI2NzE5NywiZXhwIjoxNzQyNTYzMTk3fQ.F0XDNp1pYJ-dlEqN3u4qZSvTF1P4XUK5k6nx7WGg5m4`,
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
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXN1bHQiOnsiaWQiOjE1LCJuYW1lIjoiU2lkaGFydGhhIG1haGFudGEiLCJwaG9uZSI6IjA4MTE0NjEzOTI3IiwiZW1haWwiOiJzaWRoYXJ0aGE3NTgwMTNAZ21haWwuY29tIiwiYWNjZXNzIjoie1wiYWNjZXNzXCI6IFt7XCJpZFwiOiAxLCBcIm5hbWVcIjogXCJHRVRcIn0sIHtcImlkXCI6IDIsIFwibmFtZVwiOiBcIlBPU1RcIn0sIHtcImlkXCI6IDMsIFwibmFtZVwiOiBcIlBBVENIXCJ9LCB7XCJpZFwiOiA0LCBcIm5hbWVcIjogXCJERUxFVEVcIn1dfSIsImltYWdlIjoiIiwiaXNfc3VwZXJfYWRtaW4iOjEsImNyZWF0ZWRfYXQiOiIyMDI0LTAzLTI5VDEyOjU4OjI4LjAwMFoiLCJ1cGRhdGVkX2F0IjoiMjAyNC0wNC0xNlQxMzoxNjoyNC4wMDBaIn0sImlhdCI6MTc0MTIzOTQ1MCwiZXhwIjoxNzQyNTM1NDUwfQ.CZHJifwI2O4q-8zZZmTIWAj3K4cXGM0MsmMY6LEZkK4`,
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
        //console.error(error);
        toast.error("Couldn't update user's status, Try again later");
        reject(error);
      }
    });
  };

  return (
    <JubsContext.Provider
      value={{
        assets,
        totalAssets,

        getJOBS,
        getAllJOBS,
        jobsx,

        getJobById,
        job,

        addJub,
        deleteJubs,
        UpdateJub,
      }}
    >
      {propsx.children}
    </JubsContext.Provider>
  );
};
export default JubsState;
