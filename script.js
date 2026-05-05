let QRContainer = document.getElementById("QRContainer");
let QRCode = document.getElementById("QRCode");
let input = document.getElementById("input");

function generateQR() {
    if (input.value.length > 0) {
        QRCode.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + input.value;
        QRCode.onload = () => {
            QRContainer.classList.add("show-QR")
        }
    }else{
        input.classList.add("error");
        setTimeout(()=>{
            input.classList.remove("error")
        },1000);
    }
}
input.addEventListener("keydown", function(e) {
    if(e.key === "Enter"){
        generateQR();
    }
});