let inputText = document.querySelector('#input-text');
let outputText = document.querySelector('#output-text');
let btntranslate = document.querySelector('#btn-translate');
let apiUrl = "https://api.mymemory.translated.net/get";

function errorHandle(error) {
    alert("error occurred");
    console.log("error occurred");
}

function clickHandler() {
    let text = inputText.value;
    let updatedUrl = apiUrl + "?q=" + text + "&langpair=en|hi";
    fetch(updatedUrl).then(response =>
        response.json()).then(json =>
            outputText.innerText = 
            (json.responseData.translatedText)).catch(errorHandle);
}

btntranslate.addEventListener("click", clickHandler);