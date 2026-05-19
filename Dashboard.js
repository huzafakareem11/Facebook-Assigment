let description = document.getElementById("description");
let image = document.getElementById("file");

let postContainer = document.querySelector(".postContainer");

let currentUser = {
  fullName: "Huzaifa Kareem",
  email: "huzafa48@gmail.com",
  password: "12345678"
};

function postHandler() {

  let file = image.files[0];
  let imageUrl = "";

  if (file) {
    imageUrl = URL.createObjectURL(file);
    console.log(imageUrl);
  }

  console.log("mera post handler chlaa -->");

  postContainer.innerHTML += `
    <!-- single post -->
    <div class="post mb-4">

      <!-- post header -->
      <div class="postHeader d-flex justify-content-between align-items-center px-4">
        <div class="d-flex align-items-center gap-3 margin">
          <img src="https://images.seeklogo.com/logo-png/48/1/vercel-logo-png_seeklogo-480587.png"
            width="50" height="50" id="postLogo">

          <div class="d-flex flex-column align-items-center">
            <h5>${currentUser.fullName}</h5>
            <span>randomm</span>
          </div>
        </div>

        <div>
          <i class="fa-solid fa-x"></i>
        </div>
      </div>

      <!-- post Description -->
      <div class="postDescription text-start px-4">
        <p class="mb-2 mt-4">${description.value}</p>
      </div>

      <!-- post Image -->
      <div class="${imageUrl ? 'postImage' : 'hidden'}">
        ${imageUrl ? `<img src="${imageUrl}" alt="">` : ""}
      </div>

      <!-- post like area -->
      <div class="postLike d-flex justify-content-between px-4 mt-3">
        <div>
          <i class="fa-solid fa-thumbs-up text-primary"></i>
          <i class="fa-solid fa-heart text-danger"></i>
          <span>12K</span>
        </div>
        <div>
          <span>2.5K comments</span> · <span>1.2K shares</span>
        </div>
      </div>

      <hr>

      <div class="postBtnLikeShareComment d-flex justify-content-around">
        <button>Like</button>
        <button>Comment</button>
        <button>Share</button>
      </div>

    </div>
  `;

  description.value = "";
  image.value = "";
}

function logoutHandler() {
  console.log("mera logout handler chlaa -->");

  currentUser = null;

  console.log("mery dashboard mai current user -->", currentUser);

  if (!currentUser) {
    window.location.href = "pages/login.html";
  }
}