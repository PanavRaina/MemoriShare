import React,{useEffect} from 'react';
import {Container , AppBar , Typography, Grow, Grid} from '@material-ui/core';
import { useDispatch } from 'react-redux';

import {getPosts} from './actions/posts.js'
import Posts from './components/Posts/Posts.js';
import Form from './components/Form/Form.js';
import MemoriShare from './images/test3.png';
import useStyles from './styles.js';

const App = () => {
    const classes = useStyles()
    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(getPosts);
    },[dispatch]);

    return(
        <Container maxWidth="lg">
            <AppBar className={classes.appBar}  position='static' color='inherit'>
                <img src={MemoriShare} alt='MemoriShare' height="60" />
                <Typography className={classes.heading} variant='h3' align='center'>MemoriShare</Typography>
            </AppBar>
            <Grow in>
                <Container>
                    <Grid container justifyContent='space-between' alignItems='stretch' spacing={3} >
                        <Grid item xs={12} sm={7}>
                            <Posts/>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                           <Form/> 
                        </Grid>
                    </Grid>
                </Container>
            </Grow>
        </Container>
    );
}

export default App;