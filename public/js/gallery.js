document.addEventListener("DOMContentLoaded", () => {

  const galleryContainer = document.getElementById("galleryContainer");

  const galleryItems = [
    // IMAGES
    { type: "image", src: "images/gallery/manadu.jpg" },
    { type: "image", src: "images/gallery/mandapam.jpg" },
    { type: "image", src: "images/gallery/jilabe.jpg" },
    { type: "image", src: "images/gallery/salads_1.jpg" },
    { type: "image", src: "images/gallery/tea.jpg" },
    { type: "image", src: "images/gallery/arrangements.jpg" },
    { type: "image", src: "images/gallery/buffet.jpg" },
    { type: "image", src: "images/gallery/curd_salad.jpg" },
    { type: "image", src: "images/gallery/decor.jpg" },
    { type: "image", src: "images/gallery/live_serving.jpg" },
    { type: "image", src: "images/gallery/customer_eating_1.jpg" },
    { type: "image", src: "images/gallery/customer_eating.jpg" },
    { type: "image", src: "images/gallery/fruit_decor.jpg" },
    { type: "image", src: "images/gallery/fruit_salad.jpg" },
    { type: "image", src: "images/gallery/grill_hanging.jpg" },
    { type: "image", src: "images/gallery/grill_pose.jpg" },
    { type: "image", src: "images/gallery/IMG-20210909-WA0032.jpg" },
    { type: "image", src: "images/gallery/industrial.jpg" },
    { type: "image", src: "images/gallery/leaf_img.jpg" },
    { type: "image", src: "images/gallery/live_serving_2.jpg" },
    { type: "image", src: "images/gallery/live_serving_3.jpg" },
    { type: "image", src: "images/gallery/mahal_setting.jpg" },
    { type: "image", src: "images/gallery/mahal_view.jpg" },
    { type: "image", src: "images/gallery/mahal.jpg" },
    { type: "image", src: "images/gallery/mini_gulabjamun.jpg" },
    { type: "image", src: "images/gallery/multiple_salads.jpg" },
    { type: "image", src: "images/gallery/muruku.jpg" },
    { type: "image", src: "images/gallery/outdoor_decor.jpg" },
    { type: "image", src: "images/gallery/overall_view.jpg" },
    { type: "image", src: "images/gallery/paneer_fry.jpg" },
    { type: "image", src: "images/gallery/paneer_fry2.jpg" },
    { type: "image", src: "images/gallery/paneer_stick.jpg" },
    { type: "image", src: "images/gallery/pasta.jpg" },
    { type: "image", src: "images/gallery/plate_view.jpg" },
    { type: "image", src: "images/gallery/pretty_img.jpg" },
    { type: "image", src: "images/gallery/school.jpg" },
    { type: "image", src: "images/gallery/service_img.jpg" },
    { type: "image", src: "images/gallery/service_ladies.jpg" },
    { type: "image", src: "images/gallery/serving2.jpg" },
    { type: "image", src: "images/gallery/serving.jpg" },
    { type: "image", src: "images/gallery/settings.jpg" },
    { type: "image", src: "images/gallery/social1.jpg" },
    { type: "image", src: "images/gallery/swan_pic.jpg" },
    { type: "image", src: "images/gallery/table_arrangement.jpg" },
    { type: "image", src: "images/gallery/table_view.jpg" },
    { type: "image", src: "images/gallery/team_photo.jpg" },
    { type: "image", src: "images/gallery/team_pic_2.jpg" },
    { type: "image", src: "images/gallery/team_pic2.jpg" },
    { type: "image", src: "images/gallery/team_pic3.jpg" },
    { type: "image", src: "images/gallery/team_pic4.jpg" },
    { type: "image", src: "images/gallery/vegetable_salad.jpg" },
    { type: "image", src: "images/gallery/apple.jpg" },
    { type: "image", src: "images/gallery/pinkrasakula.jpg" }, 
    { type: "image", src: "images/gallery/green.jpg" },

    // VIDEO (with audio)
    //{
      //type: "video",
      //src: "videos/catering_setup.mp4",
      //poster: "images/gallery/video_front.jpg"
    //}
    
  ];

  galleryItems.forEach(item => {

    if (item.type === "image") {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "Gallery Image";
      img.loading = "lazy";
      galleryContainer.appendChild(img);
    }

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.poster = item.poster;
      video.controls = true;        // 🔊 enables audio
      video.preload = "metadata";
      video.playsInline = true;     // 📱 mobile support
      galleryContainer.appendChild(video);
    }

  });

});
