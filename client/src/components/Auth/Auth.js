import React,{useState} from 'react';
import { Avatar,Button,Paper,Grid,Typography,Container, TextField } from '@material-ui/core';
import { GoogleOAuthProvider,GoogleLogin,MyCustomButton } from '@react-oauth/google';
import {useNavigate} from 'react-router-dom';
import {useDispatch} from 'react-redux';
import jwtDecode from "jwt-decode";
import LockOutlinedIcon from '@material-ui/icons/LockOpenOutlined';
import Input from './Input';
import useStyles from './styles'
import Icon from './icon'
import {signin,signup} from '../../actions/auth'

const initialState = {firstName:'',lastName:'',email:'',password:'',confirmPassword:''};

// import "./styles.css"


const Auth = () => {
    const classes = useStyles();
    const [showPassword , setShowPassword] = useState(false);
    const navigate = useNavigate();
    const [isSignup,setIsSignUp] = useState(false);
    const [formData,setformData] = useState(initialState);
    const dispatch = useDispatch();

    const handleShowPassword = () => setShowPassword((prevShowPassword) => !prevShowPassword);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(isSignup){
            dispatch(signup(formData,navigate));
        }
        else{
            dispatch(signin(formData,navigate));
        }
    };

    const handleChange = (e) => {
        setformData({...formData,[e.target.name]:e.target.value});
    };

    const switchMode = () => {
        setIsSignUp((prevIsSignup) => !prevIsSignup);
        setShowPassword(false);
    }

    const googleSuccess = async (res) => {
        const decoded = jwtDecode(res.credential);
        const result = decoded;
        const token = res?.credential;

        try {
            dispatch({ type: "AUTH", data: { result, token } });

            navigate('/');
        } catch (error) {
            console.log(error);
        }
    }
    const googleError = (error) => {
        console.log("Google Sign In was unsuccessful. Try Again Later");
    }

    return (
        <Container component='main' maxWidth='sm'>
            <Paper className={classes.paper} elevation={3}>
                <Avatar className={classes.avatar} >
                    <LockOutlinedIcon />
                </Avatar>
                <Typography variant='h5'>{isSignup ? 'Sign Up' : 'Sign In'}</Typography>
                <form className={classes.form} onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        {
                            isSignup && (
                                <>
                                    <Input name="firstName" label='First Name' handleChange={handleChange} autoFocus half />
                                    <Input name="lastName" label='First Name' handleChange={handleChange} half />
                                </>
                            )
                        }
                        <Input name='email' label='Email Address' handleChange={handleChange} type='email' />
                        <Input name='password' label='Password' handleChange={handleChange} type={showPassword ? 'text' : 'password'} handleShowPassword={handleShowPassword} />
                        { isSignup && <Input name="confirmPassword" label="Repeat Password" handleChange={handleChange} type="password" /> }
                    </Grid>
                        <Button type='submit' fullWidth variant='contained' color='primary' className={classes.submit}>
                            {isSignup ? 'Sign Up' : 'Sign In'}
                        </Button>



                        <GoogleOAuthProvider clientId='794599764489-jaodo4cjit6no5gqmbbs0701ll5a9gvl.apps.googleusercontent.com'>
                        <GoogleLogin clientId='794599764489-jaodo4cjit6no5gqmbbs0701ll5a9gvl.apps.googleusercontent.com' onSuccess={googleSuccess} className={classes.googleButton} onError={googleError} useOneTap />
                        </GoogleOAuthProvider>
                        


                    <Grid container justifyContent='flex-end'>
                        <Grid item>
                            <Button onClick={switchMode} >
                                {isSignup ? 'Already have an account? Sign In ' : "Dont't have an account? Sign Up"}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Container>
    )
}

export default Auth