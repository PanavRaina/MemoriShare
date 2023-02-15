import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  paper: {
    marginTop: theme.spacing(8),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: theme.spacing(2),
  },
  root: {
    '& .MuiTextField-root': {
      margin: theme.spacing(1),
    },
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main,
  },
  form: {
    width: '100%', // Fix IE 11 issue.
    marginTop: theme.spacing(3),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
  },
  googleButton: {
    marginBottom: theme.spacing(2),
    justifyContent:'center'
  },
})); 


// .paper {
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   padding: 1rem;
// }

// .form {
//   width: 100%;
// }
// .submit {
//   margin: 10px 0 !important;
// }
// .googleButton {
//   justify-content: center !important;
//   margin-bottom: 10px !important;
// }