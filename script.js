const answradio = [["Laki-laki","Perempuan"],["Ya", "Tidak"]]
const cigs = ["Gudang Garam Filter", "Lucky Strike", "Marlboro", "Esse"]
const text = "Siapa nama Anda ? "
const num =  "Berapa Umur anda ? "
const radio = ["Apa jenis kelamin anda","Apakah anda perokok ? "]
const checkbx = "Jika anda perokok, rokok apa yang anda pernah coba ?"

const form = document.createElement("form")

function textQuestion(question, id, name, type ){
    const textLabel = document.createElement("label")
    const inputText = document.createElement("input")
    const divL = document.createElement("div")
    const divI = document.createElement("div")
    textLabel.textContent = question
    textLabel.setAttribute("for",id)
    inputText.setAttribute("id", id)
    inputText.setAttribute("type", type)
    inputText.setAttribute("name", name)
    divL.append(textLabel)
    divI.append(inputText)
    form.append(divL, divI)
}

function radioQuestion(question, answer){
    for(let i = 0; i<question.length; i++){
        const divQ = document.createElement("div")
        const label = document.createElement("label")
        label.textContent = question[i]
        divQ.append(label)
        form.append(divQ)
        for(let j = 0; j<answer[i].length;j++){
            const ansLabel = document.createElement("label")
            const input = document.createElement("input")
            input.setAttribute("id", answer[i][j])
            input.setAttribute("type", "radio")
            input.setAttribute("name", question[i])
            ansLabel.setAttribute("for", answer[i][j])
            ansLabel.textContent = answer[i][j]
            form.append(input, ansLabel)
        }        
    }
}

function checkboxQuestion(question, answer, name){
   const divQ = document.createElement("div")
   const label = document.createElement("label")
   label.textContent = question;
   divQ.append(label)
   form.append(divQ)
   for(let y =0; y<answer.length;y++){
        const div = document.createElement("div")
        const input = document.createElement("input")
        const ansLabel = document.createElement("label")
        input.setAttribute("id", answer[y])
        input.setAttribute("type", "checkbox")
        input.setAttribute("name", name)
        ansLabel.textContent =answer[y]
        ansLabel.setAttribute("for", answer[y])
        div.append(input, ansLabel)
        form.append(div)
   } 
}

function btnCreate(text, type, id){
    const button = document.createElement("button")
    button.textContent = text
    button.setAttribute("type", type )
    button.setAttribute("id", id)
    form.append(button)
}



function formAsembly(){
    textQuestion(text, "nama", "nama", "text")
    textQuestion(num, "age", "age", "number")
    radioQuestion(radio, answradio)
    checkboxQuestion(checkbx, cigs)
    btnCreate("Submit", "submit", "submit")
    btnCreate("Reset", "reset", "reset")


    document.body.append(form)
}

formAsembly()