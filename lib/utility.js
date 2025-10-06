export function createToast(toastObj) {
    const toastDiv = document.createElement("div");
    toastDiv.className = "toast";
    toastDiv.innerText = toastObj.message;
    document.body.appendChild(toastDiv);

    requestAnimationFrame(()=> toastDiv.classList.add("show"));

    setTimeout(() => {
        toastDiv.classList.remove("show");
        toastDiv.classList.add("hide");
        setTimeout(() => {
            document.body.removeChild(toastDiv);
        }, 500); // Match the CSS transition duration
    }, 3000);
}

export function createAlert(alertObj) {
    const alertDiv = document.createElement("div");
    alertDiv.className = "alertHolder";

    // this will create the callout div
    const alertCallout = document.createElement("div");
    alertCallout.className = "alert-callout-out";
    alertDiv.appendChild(alertCallout);

    // This will create the title or h1
    const title = document.createElement("h1");
    alertCallout.appendChild(title);
    title.innerText = "Alert Title";
    
    // This appends the the alertDiv in the body
    document.body.appendChild(alertDiv);
}

    // <div class="alertHolder">
    //     <div class="alert-callout-out">
    //         <h1>Alert Title</h1>
    //         <p>Lorem ipsum dolor sit amet consectetur         adipisicing elit. Porro maiores sint commodi possimus dolore quo architecto earum, assumenda, in a inventore fugiat ab amet ex nihil rem omnis dolor ad.</p>
    //         <span class="x-close-alert">X</span>
    //         <div class="button-bar">
    //             <div class="btn-confirm">Confirm</div>
    //             <div class="btn-cancel">Cancel</div>
    //         </div>
    //     </div>
    // </div>
