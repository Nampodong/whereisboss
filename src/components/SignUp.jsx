import { useForm } from 'react-hook-form'

function SignUp(params){
    const {register, handleSubmit}=useForm()

    const onSubmit=function(data){
        console.log(data)
        alert("회원가입을 축하합니다!")
    }

    return <form onSubmit={handleSubmit(onSubmit)}>
        <div>
            <label>아이디</label>
            <input {...register("id", { required: true, maxLength: 20})} />
        </div>
        <div>
            <label>비밀번호</label>
            <input type ="number" {...register("password", { required: true, min:20, max:9999999})} />
        </div>
        <button type="submit">회원가입</button>
    </form>
}

export default SignUp