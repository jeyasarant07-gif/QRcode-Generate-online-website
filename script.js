const frm=document.querySelector('#frm')
const output=document.querySelector('#output')
const spinner=document.querySelector('#loding')
const qrElement=document.querySelector('#qrcode')
const btnSave=document.querySelector('#btn-save')

function generateQrcode(e){
    e.preventDefault()
    const url =document.querySelector('#url').value
    const size =document.querySelector('#size').value
    const clrDark =document.querySelector('#colorDark').value
    const clrLight =document.querySelector('#colorLight').value


    if(url===""){
        alert("Please Enter Your Website Link")
    }
    else{
        //show loding
        spinner.style.display='flex'

        //hide 1s loding
        setTimeout(()=>{
            spinner.style.display='none'
            qrElement.innerHTML=""

            const qrcode=new QRCode('qrcode',{
                text:url,
                width:size,
                height:size,
                colorDark:clrDark,
                colorLight:clrLight,
                correctLevel:QRCode.CorrectLevel.H 
            })
        },1000)

        createGenerateLink()

    }
}

frm.addEventListener('submit',generateQrcode)

function createGenerateLink(){
    const imgSrc=qrElement.querySelector('img').src
    btnSave.href=imgSrc
}

btnSave.addEventListener('click',()=>{
    setTimeout(()=>{
        btnSave.download='qrcode'
    },50)
    
    
})