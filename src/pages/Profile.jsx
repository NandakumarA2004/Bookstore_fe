import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { addBook, soldBook } from "../services/AllApi";
import Editprofile from "../components/Editprofile";
import { AuthContext } from "../context/AuthContext";




const Profile = () => {

const [soldBookData, setsoldBookData] = useState([])
  const { token, user } = useContext(AuthContext)

  //soldbook

  const soldBooksList = async () => {
    if (token) {
      const header = {
        Authorization: `Bearer ${token}`
      };
      try {
        const apiResponse = await soldBook(header);
        if (apiResponse.status === 200) {
          setsoldBookData(apiResponse.data);
        }
      } catch (error) {
        console.log(error);
        toast.error("Error occurred while fetching the book details");
      }
    }
  };

  const [Activesection, setActivesection] = useState("");
  const [ UploadedImage,setUploadedImage] = useState(null);
  const [preview, setPreview] = useState(
    "https://i.pinimg.com/564x/e8/ee/07/e8ee0728e1ba12edd484c111c1f492f2.jpg"
  );

  const [previewList, setPreviewList] = useState([]);

  useEffect(() => {
    if (token) {
      soldBooksList();
    }
  }, [token]);

  const imageupload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    setPreview(imageURL);

    if (previewList.length < 3) {
      setPreviewList((prev) => [...prev, imageURL]);
    }

    setUploadedImage(file);

    setBookData((prev) => ({
      ...prev,
      uploadImage: [...prev.uploadImage, file],
    }));
  };

 
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    numberofPage: 0,
    imageUrl: "",
    price: 0,
    discountPrice: 0,
    abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    uploadImage: []
  });

  const onAddBookClick = async (e) => {
    e.preventDefault();

    try {
      if (
        bookData.title === "" ||
        bookData.isbn === "" ||
        bookData.abstract === "" ||
        bookData.author === "" ||
        bookData.category === "" ||
        bookData.imageUrl === "" ||
        bookData.language === "" ||
        bookData.numberofPage === 0 ||
        bookData.price === 0 ||
        bookData.publisher === ""
      ) {
        toast.warning("Please fill the form completely");
        return;
      }

      if (bookData.uploadImage.length === 0) {
        toast.warning("Please upload at least one image");
        return;
      }

      let reqBody = new FormData();

      for (let key in bookData) {
        if (key !== "uploadImage") {
          reqBody.append(key, bookData[key]);
        } else {
          bookData.uploadImage.forEach((eachfile) => {
            reqBody.append("uploadImage", eachfile);
          });
        }
      }


      let header = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      };

      let apiResponse = await addBook(reqBody, header);
      console.log(apiResponse);

      if (apiResponse.status === 201) {
        toast.success("Book added successfully!");
        setBookData({
          title: "",
          author: "",
          numberofPage: 0,
          imageUrl: "",
          price: 0,
          discountPrice: 0,
          abstract: "",
          publisher: "",
          language: "",
          isbn: "",
          category: "",
          uploadImage: []
        });
        setPreview("https://i.pinimg.com/564x/e8/ee/07/e8ee0728e1ba12edd484c111c1f492f2.jpg");
        setPreviewList([]);
        document.getElementById("form1").reset();
      } else {
        const errorMessage = apiResponse.response?.data?.message || "Failed to add book. Please try again.";
        toast.error(errorMessage);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error occurred while adding the book");
    }
  };

  return (
    <div>
      <div className="w-full h-70 bg-[#0a1a2f] flex">
        <div className="w-70 h-70 bg-red-700 border-white rounded-full mt-20  ms-30"> <img src={user?.profilePic ? user.profilePic : undefined} alt="" /> </div>
      </div>

      <div className="mt-40 ms-40 flex justify-content-between gap-200 items-center">
        <h1 className="text-2xl">
          {user?.userName || ""} <FontAwesomeIcon icon={faCircleCheck} />
        </h1>

        {/* <button className="bg-blue-400 text-white p-2 rounded-sm">
          <FontAwesomeIcon icon={faEdit} /> Edit
        </button> */}
        {Editprofile && <Editprofile />}
      </div>

      <div className="flex justify-content-center align-content-center ms-20 me-20 mb-20">
        <p className="text-center">   
          {user?.bio || ""}
        </p>
      </div>

      <div className="flex justify-center mt-12 gap-5">
        <button
          onClick={() => setActivesection("sellbook")}
          className="border-2 p-2"
        >
          Sell books
        </button>
        <button
          onClick={() => setActivesection("bookadd")}
          className="border-2 p-2"
        >
          Book status
        </button>
        <button
          onClick={() => setActivesection("purchase")}
          className="border-2 p-2"
        >
          Purchase History
        </button>
      </div>

      {Activesection === "sellbook" ? (
        <div className="flex justify-center items-center mt-10">
          <div className="bg-[#0a1a2f] w-[1000px] h-[750px] ">
            <h1 className="text-center mt-10 text-2xl text-white">
              Book details
            </h1>

            <form id="form1">
              <div className="flex gap-4 ">
                {/* LEFT */}
                <div className="w-1/2 ms-5">
                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="Title"
                    onChange={(e) =>
                      setBookData({ ...bookData, title: e.target.value })
                    }
                    type="text"
                  />

                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="Author"
                    onChange={(e) =>
                      setBookData({ ...bookData, author: e.target.value })
                    }
                    type="text"
                  />

                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="No of pages"
                    onChange={(e) =>
                      setBookData({
                        ...bookData,
                        numberofPage: Number(e.target.value),
                      })
                    }
                    type="number"
                  />

                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="Image url"
                    onChange={(e) =>
                      setBookData({ ...bookData, imageUrl: e.target.value })
                    }
                    type="text"
                  />

                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="Price"
                    onChange={(e) =>
                      setBookData({
                        ...bookData,
                        price: Number(e.target.value),
                      })
                    }
                    type="number"
                  />

                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="Discounted Price"
                    onChange={(e) =>
                      setBookData({
                        ...bookData,
                        discountPrice: Number(e.target.value),
                      })
                    }
                    type="number"
                  />

                  <textarea
                    className="text-center mt-10 bg-white w-80 h-30 border rounded p-2"
                    placeholder="Abstract"
                    onChange={(e) =>
                      setBookData({ ...bookData, abstract: e.target.value })
                    }
                  />
                </div>

                {/* RIGHT */}
                <div className="w-1/2">
                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="Publisher"
                    onChange={(e) =>
                      setBookData({ ...bookData, publisher: e.target.value })
                    }
                    type="text"
                  />

                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="Language"
                    onChange={(e) =>
                      setBookData({ ...bookData, language: e.target.value })
                    }
                    type="text"
                  />

                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="ISBN"
                    onChange={(e) =>
                      setBookData({ ...bookData, isbn: e.target.value })
                    }
                    type="text"
                  />

                  <input
                    className="text-center mt-10 bg-white w-80 border rounded p-2"
                    placeholder="Category"
                    onChange={(e) =>
                      setBookData({ ...bookData, category: e.target.value })
                    }
                    type="text"
                  />

                  <div className="flex content-center">
                    <label htmlFor="imgUpload">
                      <img className="w-35 mt-15 ms-30" src={preview} alt="" />
                      <input
                        onChange={imageupload}
                        className="hidden"
                        type="file"
                        id="imgUpload"
                        accept="image/*"
                      />
                    </label>

                    <div className="flex mt-3 me-25">
                      {previewList.map((eachimg, index) => (
                        <img key={index} className="w-25" src={eachimg} alt="" />
                      ))}

                      {previewList.length < 3 && (
                        <label htmlFor="imgup">
                          <img
                            className="w-10"
                            src="https://cdn-icons-png.freepik.com/512/10233/10233645.png"
                            alt=""
                          />
                          <input
                            className="hidden"
                            onChange={imageupload}
                            type="file"
                            id="imgup"
                          />
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-center mt-10 gap-5">
                    <button
                      type="reset"
                      className="bg-yellow-400 border rounded p-2 text-black"
                    >
                      Reset
                    </button>

                    <button
                      onClick={onAddBookClick}
                      className="bg-green-700 border rounded p-2 text-white"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      ) : Activesection === "bookadd" ? (
        <div className="flex justify-center mt-5 items-center gap-4 flex-wrap px-10">
          {soldBookData?.length > 0 ? (
            soldBookData.map((book) => (
              <div key={book._id} className="border p-4 rounded-lg shadow-md w-64 bg-white">
                <img
                  src={book.bookImage}
                  alt={book.bookName}
                  className="w-full h-40 object-cover rounded-md mb-2"
                />
                <h2 className="text-xl font-bold truncate" title={book.bookName}>
                  {book.bookName}
                </h2>
                 <h2 className="text-xl font-bold truncate" title={book.bookName}>
                  {book.bookId}
                </h2>
                <p className="text-gray-600 line-clamp-2 text-sm">
                  {book.bookDesc}
                </p>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-green-600 font-bold">
                    ₹{book.bookDiscountPrice}
                  </span>
                  <span className="text-gray-400 line-through text-sm">
                    ₹{book.bookPrice}
                  </span>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  Buyer: {book.buyerMail}
                </div>
              </div>
            ))
          ) : (
            <h1 className="text-center">No books sold yet</h1>
          )}
        </div>
      ) : Activesection === "purchase" ? (
        <div className="flex justify-center mt-5 items-center gap-4">
          <img
            src="https://i.pinimg.com/originals/07/58/49/075849c4c046e7b2951a31b0df30da06.gif"
            alt=""
          />
          <h1 className="text-center">No book purchased yet</h1>
        </div>
      ) : null}
    </div>
  );
};

export default Profile;