import image from "./images/spider.png"
function Profile(){
  const name = "Spider Man"
  const description = "A paasionate full-stack python developer who deals with codes to build web applications."
  return(
    <div className = "d-flex justify-content-center align-items-center min-vh-100">
      <div className = "text-center"
      style = {{
        width : "450px",
        height : "500px",
        border : "1px solid",
        padding : "20px",
        backgroundColor : "ivory",
      }}>

        <img src = {image}
        alt = "profile"
        style = {{width : "150px",
        height : "150px",
        borderRadius : "50%",
        marginBottom : "15px"
        }}
        />

        <h3>{name}</h3>
        <p>{description}</p>

        <img src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt90rF50GmG02YSFHQtFnzAKrHPTbSYsdUPQ&s"
         alt = "external" 
         style = {{borderRadius : "20%" }} />

      </div>

    </div>
  )
}

export default Profile ;