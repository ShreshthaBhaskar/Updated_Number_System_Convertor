var input1=''
var input2=''
function reset(){
    var a=document.getElementById('num1')
    var b=document.getElementById('num2')
    var c=document.getElementById('input1')
    var d=document.getElementById('input2')
    var e=document.getElementById('input3')
    var f=document.getElementById('input4')
    a.value=''
    b.value=''
    c.value=''
    d.value=''
    e.value=''
    f.value=''
}
function setValue1()
{
    var input=document.getElementById('num1').value 
    console.log(input)
    var setVal=document.getElementById('input1')
    var temp=`Enter a ${input} number`
    setVal.value=temp
    input1=input
}
function setValue2()
{
    var input=document.getElementById('num2').value
    var setVal=document.getElementById('input2')
    var temp=`${input} number`
    setVal.value=temp
    input2=input
}
function Calculation()
{
    var input_data=document.getElementById('input3').value
    if(input1=='binary' && input2=='decimal')
    {
        var res=Binary_To_Decimal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let oct_val=Binary_To_Octal(input_data)
        let Hex_val=Binary_To_Hexadecimal(input_data)
        var oct_box=document.getElementById('input6')
        var oct_lebel=document.getElementById('input5')
        oct_lebel.value='Octal Number'
        oct_box.value=oct_val
        var hex_label=document.getElementById('input7')
        var hex_box=document.getElementById('input8')
        hex_label.value='Hexadecimal Number'
        hex_box.value=Hex_val
    }
    else if(input1=='binary' && input2=='octal')
    {
        var res=Binary_To_Octal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Binary_To_Decimal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Decimal number'
        dec_box.value=dec_val
        let hex_val=Binary_To_Hexadecimal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Hexadecimal number'
        hex_box.value=hex_val
    }
    else if(input1=='octal' && input2=='decimal')
    {
        var res=Octal_To_Decimal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Octal_To_Binary(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Binary number'
        dec_box.value=dec_val
        let hex_val=Octal_To_Hexadecimal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Hexadecimal number'
        hex_box.value=hex_val
    }
    else if(input1=='decimal' && input2=='octal')
    {
        var res=Decimal_To_Octal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Decimal_To_Binary(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Binary number'
        dec_box.value=dec_val
        let hex_val=Decimal_To_Hexadecimal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Hexadecimal number'
        hex_box.value=hex_val
    }
    else if(input1=='binary' && input2=='octal')
    {
        var res=Binary_To_Octal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Binary_To_Octal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Octal number'
        dec_box.value=dec_val
        let hex_val=Binary_To_Hexadecimal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Hexadecimal number'
        hex_box.value=hex_val
    }
    else if(input1=='decimal' && input2=='binary')
    {
        var res=Decimal_To_Binary(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Decimal_To_Octal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Octal number'
        dec_box.value=dec_val
        let hex_val=Decimal_To_Hexadecimal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Hexadecimal number'
        hex_box.value=hex_val
    }
    else if(input1=='binary' && input2=='octal')
    {
        var res=Binary_To_Octal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Binary_To_Decimal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Decimal number'
        dec_box.value=dec_val
        let hex_val=Binary_To_Hexadecimal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Hexadecimal number'
        hex_box.value=hex_val
    }
    else if(input1=='decimal' && input2=='hexadecimal'){
        var res=Decimal_To_Hexadecimal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Decimal_To_Binary(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Binary number'
        dec_box.value=dec_val
        let hex_val=Decimal_To_Octal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Octal number'
        hex_box.value=hex_val
    }
    else if(input1=='binary' && input2=='hexadecimal'){
        var res=Binary_To_Hexadecimal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Binary_To_Decimal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Decimal number'
        dec_box.value=dec_val
        let hex_val=Binary_To_Octal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Octal number'
        hex_box.value=hex_val
    }
    else if(input1=='octal' && input2=='binary'){
        var res=Octal_To_Binary(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Octal_To_Decimal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Decimal number'
        dec_box.value=dec_val
        let hex_val=Octal_To_Hexadecimal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Hexadecimal number'
        hex_box.value=hex_val
    }
    else if(input1=='octal' && input2=='hexadecimal'){
        var res=Octal_To_Hexadecimal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Octal_To_Decimal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Decimal number'
        dec_box.value=dec_val
        let hex_val=Octal_To_Binary(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Binary number'
        hex_box.value=hex_val
    }
    else if(input1=='hexadecimal' && input2=='decimal'){
        var res=Hexadecimal_To_Decimal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Hexadecimal_To_Binary(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Binary number'
        dec_box.value=dec_val
        let hex_val=Hexadecimal_To_Octal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Octal number'
        hex_box.value=hex_val
    }
    else if(input1=='hexadecimal' && input2=='binary'){
        var res=Hexadecimal_To_Binary(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Hexadecimal_To_Decimal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Decimal number'
        dec_box.value=dec_val
        let hex_val=Hexadecimal_To_Octal(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Octal number'
        hex_box.value=hex_val
    }
    else if(input1=='hexadecimal' && input2=='octal'){
        var res=Hexadecimal_To_Octal(input_data)
        var result=document.getElementById('input4')
        result.value=res
        let dec_val=Hexadecimal_To_Decimal(input_data)
        var dec_box=document.getElementById('input6')
        var dec_label=document.getElementById('input5')
        dec_label.value='Decimal number'
        dec_box.value=dec_val
        let hex_val=Hexadecimal_To_Binary(input_data)
        var hex_box=document.getElementById('input8')
        var hex_label=document.getElementById('input7')
        hex_label.value='Binary number'
        hex_box.value=hex_val
    }
}
function Binary_To_Decimal(input_data){
    var len=input_data.length
    var index=0
    var sum=0
    for(let i=len-1;i>=0;i--)
    {
        let temp=parseInt(input_data[i])
        let power=Math.pow(2,index)
        index+=1
        sum+=(power*temp)

    }
    return sum
}
function Binary_To_Octal(input_data){
    var a=Binary_To_Decimal(input_data)
    var b=Decimal_To_Octal(a)
    return b
}
function Binary_To_Hexadecimal(input_data){
    var a=Binary_To_Decimal(input_data)
    var b=Decimal_To_Hexadecimal(a)
    return b
}
function Octal_To_Binary(input_data){
    console.log('call')
    var a=Octal_To_Decimal(input_data)
    var b=Decimal_To_Binary(a)
    console.log(b)
    return b
}
function Octal_To_Decimal(input_data){
    var len=input_data.length
    var index=0
    var sum=0
    for(let i=len-1;i>=0;i--)
    {
        let temp=parseInt(input_data[i])
        let power=Math.pow(8,index)
        index+=1
        sum+=(power*temp)
    }
    return sum
}
function Octal_To_Hexadecimal(input_data){
    var a=Octal_To_Decimal(input_data)
    var b=Decimal_To_Hexadecimal(a)
    return b
}
function Decimal_To_Binary(input_data){
    console.log('call')
    let ans=''
    while(input_data>0)
    {
        let r=input_data%2
        ans=ans+(r.toString())
        input_data=Math.floor(input_data/2)
    }
    let temp=ans.split('').reverse().join('')
    return temp
}
function Decimal_To_Octal(input_data){
    console.log
    let ans=''
    while(input_data>0)
    {
        let r=input_data%8
        ans=ans+(r.toString())
        input_data=Math.floor(input_data/8)
    }
    let temp=ans.split('').reverse().join('')
    console.log(ans)
    return temp
}
function Decimal_To_Hexadecimal(input_data){
    let ans=''
    while(input_data>0){
        let r=input_data%16
        if(r>=10)
        {
            let hex_Code=hexadecimal_code(r)
            ans=ans+hex_Code
        }
        else{
            ans=ans+(r.toString())
        }
        input_data=Math.floor(input_data/16)
    }
    let temp=ans.split('').reverse('').join('')
    return temp
}
function Hexadecimal_To_Decimal(input_data){
    console.log('function call')
    var len=input_data.length
    var index=0
    var sum=0
    for(let i=len-1;i>=0;i--){
        let e=input_data[i]
        let ASc=e.charCodeAt(0)
        if(ASc>=65 && ASc<=71)
        {
            let code=hexadecimal(e)
            let power=Math.pow(16,index)
            index+=1
           sum+=(power*code)
        }else{
            let temp=parseInt(input_data[i])
            let power=Math.pow(16,index)
            index+=1
            sum+=(power*temp)
        }
    }
    console.log(sum)
    return sum
}
function Hexadecimal_To_Binary(input_data){
    var a=Hexadecimal_To_Decimal(input_data)
    var b=Decimal_To_Binary(a)
    return b
}
function Hexadecimal_To_Octal(input_data){
    var a=Hexadecimal_To_Decimal(input_data)
    var b=Decimal_To_Octal(a)
    return b
}
function hexadecimal_code(input){
    if(input==10){
        return 'A'
    }
    else if(input=11){
        return 'B'
    }
    else if(input=12){
        return 'C'
    }
    else if(input=13){
        return 'D'
    }
    else if(input=14){
        return 'E'
    }
    else{
        return 'F'
    }
}
function hexadecimal(input){
    if(input=='A'){
        return 10
    }
    else if(input='B'){
        return 11
    }
    else if(input='C'){
        return 12
    }
    else if(input='D'){
        return 13
    }
    else if(input='E'){
        return 14
    }
    else{
        return 15
    }
}