import { BASE_URL } from "../constant";
import JubsContext from "../context/JUBSContext/JUBSContext";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const JubsState = (propsx) => {
  const [assets, setAssets] = useState([]);
  const [totalAssets, setTotalAssets] = useState(0);

  const [asset, setAsset] = useState(null);

  const getSearchAssets = async (props) => {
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

  const getAAsset = async (props) => {
    const { slug } = props;

    // API Call
    console.log("THIS IS SLUG");
    console.log(slug);

    try {
      const response = await fetch(`${BASE_URL}/asset/resell/getx/${slug}`, {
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

          property_images: JSON.parse(item.property_images),
          floor_plan: JSON.parse(item.floor_plan),
          aminities: JSON.parse(item.aminities),
          landmarks: JSON.parse(item.landmarks),
          faqs: JSON.parse(item.faqs),
          brochure: JSON.parse(item.brochure),
        }));

        if (json.data.length > 0) {
          setAsset(parsedData[0]);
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

    try {
      const response = await fetch(`${BASE_URL}/jubs/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ data }),
      });

      if (response.status === 200) {
        getInventories({ page: 1 });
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
        getInventories({ page: page });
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

    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${BASE_URL}/inventory/update/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ data }),
        });

        if (response.status === 200) {
          toast.success("Resell Asset updated successfully");

          getInventories({ page: 1 });

          resolve(true);
        } else if (response.status === 403) {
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
        getSearchAssets,

        getAAsset,
        asset,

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
