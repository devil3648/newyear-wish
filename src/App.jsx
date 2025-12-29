import React, { useState } from "react";
import Landing from "./pages/Landing";
import Story from "./pages/Story"
import Gallery from "./pages/Gallery";
import PreviousYearGallery from "./pages/PreviousYearGallery";
import PreviousPhotoViewer from "./pages/PreviousPhotoViewer";

const App = () => {
  const [currentPage, setCurrentPage] = useState("landing");

  const [viewer, setViewer] = useState(null);


  return (
    <div className="app-bg">
      {currentPage === "landing" && (
        <Landing
          goToStory={() => setCurrentPage("story")}
          goToGallery={() => setCurrentPage("gallery")}
          goToPrevious={() => setCurrentPage("previousGrid")}
        />
      )}

      {currentPage === "story" && (
        <Story
          goBack={() => setCurrentPage("landing")}
          goToPrevious={() => setCurrentPage("previousGrid")}
        />
      )}
      
      {currentPage === "gallery" && (
       <Gallery goBack={() => setCurrentPage("landing")} />
      )}


        {currentPage === "previousGrid" && (
           <PreviousYearGallery
            goBack={() => setCurrentPage("landing")}
            openViewer={(year, index) => {
              setViewer({ year, index });
              setCurrentPage("viewer");
            }}
           />
         )}


      {currentPage === "viewer" && viewer && (
        <PreviousPhotoViewer
          year={viewer.year}
          index={viewer.index}
          goBackToGrid={() => setCurrentPage("previousGrid")}
          goNext={() =>
            setViewer((v) => ({ ...v, index: v.index + 1 }))
          }
          goPrev={() =>
            setViewer((v) => ({ ...v, index: v.index - 1 }))
          }
        />
      )}


    </div>
  );
};

export default App;
