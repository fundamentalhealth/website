import Box from '@mui/material/Box';
import { useFormik } from 'formik';
import * as yup from 'yup'
import { Button, Container, Grid, Paper, Typography } from '@mui/material';
import {TextField} from '@mui/material';

const validationSchema = yup.object({
    firstName: yup
        .string()
        .required('Please enter your first name'),
    lastName: yup
        .string()
        .required('Please enter your last name'),
    emailAddress: yup
        .string()
        .email()
        .required("Please enter your email address"),
    subject: yup
        .string()
        .required("Please enter a subject for this message"),
    message: yup
        .string()
        .required("Please enter why you are contacting us")
});

type Contact = yup.InferType<typeof validationSchema>;

const contact: Contact = {
    firstName: "",
    lastName: "",
    emailAddress: "",
    subject: "",
    message: ""
}

const ContactUsForm = ({} : {}) =>{

    const formik = useFormik({
        initialValues: contact,
        validationSchema: validationSchema,
        onSubmit: (values) => {
            alert(JSON.stringify(values, null, 2));
        }
    })

    return (
        <Paper sx={{padding:2, height:'100%'}}>
            <Typography variant='h5' sx={{textAlign: 'left'}}>Send us a message</Typography>
            <form onSubmit={formik.handleSubmit}>
                <Container maxWidth={'lg'}>
                    <Grid container spacing={2}>
                        <Grid item sm={6}>
                            <TextField 
                                id="firstName"
                                name="firstName"
                                label="First name"
                                type="text"
                                variant="standard"
                                fullWidth={true}
                                value={formik.values.firstName}
                                onChange={formik.handleChange}
                                error={formik.touched.firstName && Boolean(formik.errors.firstName)}
                                helperText={formik.touched.firstName && formik.errors.firstName}
                            ></TextField>
                        </Grid>
                        <Grid item sm={6}>
                            <TextField 
                                id="lastName"
                                name="lastName"
                                label="Last name"
                                type="text"
                                variant="standard"
                                fullWidth={true}
                                value={formik.values.lastName}
                                onChange={formik.handleChange}
                                error={formik.touched.lastName && Boolean(formik.errors.lastName)}
                                helperText={formik.touched.lastName && formik.errors.lastName}
                            ></TextField>
                        </Grid>
                        <Grid item sm={12}>
                            <TextField 
                                id="emailAddress"
                                name="emailAddress"
                                label="Email address"
                                type="text"
                                variant="standard"
                                fullWidth={true}
                                value={formik.values.emailAddress}
                                onChange={formik.handleChange}
                                error={formik.touched.emailAddress && Boolean(formik.errors.emailAddress)}
                                helperText={formik.touched.emailAddress && formik.errors.emailAddress}
                            ></TextField>
                        </Grid>
                        <Grid item sm={12}>
                            <TextField 
                                id="subject"
                                name="subject"
                                label="Subject"
                                type="text"
                                variant="standard"
                                fullWidth={true}
                                value={formik.values.subject}
                                onChange={formik.handleChange}
                                error={formik.touched.subject && Boolean(formik.errors.subject)}
                                helperText={formik.touched.subject && formik.errors.subject}
                            ></TextField>
                        </Grid>
                        <Grid item sm={12}>
                            <TextField 
                                id="message"
                                multiline
                                name="message"
                                label="Message"
                                type="text"
                                variant="standard"
                                rows={4}
                                fullWidth={true}
                                value={formik.values.message}
                                onChange={formik.handleChange}
                                error={formik.touched.message && Boolean(formik.errors.message)}
                                helperText={formik.touched.message && formik.errors.message}
                            ></TextField>
                        </Grid>
                    </Grid>
                </Container>
                <Button color="primary" type='submit'>Submit</Button>
            </form>
        </Paper>
    )};

export default ContactUsForm;