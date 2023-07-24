import React, { useState } from 'react'
import FullLayout from '../../src/layouts/FullLayout'
import { ThemeProvider } from "@mui/material/styles";
import theme from '../../src/theme/theme'
import {
  Grid,
  Stack,
  TextField,
  Button,
} from "@mui/material";
import BaseCard from "../../src/components/baseCard/BaseCard";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
//import TinyMCEEditor from '../components/TinyMCEEditor';
import TinyMCEEditor from '@/src/components/tinymce';


const Add = () => {
  const [form, setForm] = useState({})
  const [content, setContent] = useState('');

  const handleEditorChange = (newContent) => {
    setContent(newContent);
  };
  
  const onChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    }
    )
    // if (e.target.name == 'title') {
    //   setTitle(e.target.value)
    // }
    // else if (e.target.name == 'category') {
    //   setcategory(e.target.value)
    // }
    // else if (e.target.name == 'size') {
    //   setSize(e.target.value)
    // }
    // else if (e.target.name == 'color') {
    //   setColor(e.target.value)
    // }
    // else if (e.target.name == 'slug') {
    //   setSlug(e.target.value)
    // }else if (e.target.name == 'price') {
    //   setPrice(e.target.value)
    // }
    // else if (e.target.name == 'description') {
    //   setDescription(e.target.value)
    // }
    // else if (e.target.name == 'availableqty') {
    //   setAvailableqty(e.target.value)
    // }
  }
 
  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/addproducts', form);

      if (response.status === 200) {
        // Handle successful form submission
        console.log('Form submitted successfully');
      } else {
        // Handle submission error
        console.error('Error submitting form');
      }
    } catch (error) {
      // Handle submission error
      console.error('Error submitting form:', error);
    }
    console.log(form);
    // Clear the form after submission
    setForm({});
    

  }
  return (

    <ThemeProvider theme={theme}>
      <style jsx global>{`
                footer{
                    display: none;
                }
            `}
      </style>

      <FullLayout>
        <form onSubmit={submitForm} >
          <Grid container spacing={0}>
            <Grid item xs={12} lg={12}>
              <BaseCard title="Add a product">
                <Stack spacing={3}>
                  <TextField value={form.title || ''} onChange={onChange}
                    // value={form.title? form.title:""}  value={form.title || ''}
                    name="title"
                    label="Title"
                    variant="outlined"
                  />
                  <TextField value={form.category || ''} onChange={onChange} name="category" label="category" variant="outlined" />
                  <TextField value={form.size || ''} onChange={onChange} name="size" label="Size" variant="outlined" />
                  <TextField value={form.price || ''} onChange={onChange} id='price' type='price' name="price" label="Price" variant="outlined" />
                  <TextField value={form.color || ''} onChange={onChange}
                    name="color"
                    label="Color"
                    variant="outlined"
                  />
                  <TextField value={form.img || ''} onChange={onChange}
                    name="img"
                    label="img"
                    variant="outlined"
                  />
                  <TextField value={form.availableqty || ''} onChange={onChange}
                    name="availableqty"
                    label="availableqty"
                    variant="outlined"
                  />
                  <TextField value={form.slug || ''} onChange={onChange}
                    name="slug"
                    label="Slug"
                    variant="outlined"
                  />
                  <TextField value={form.description || ''} onChange={onChange}
                    name="description"
                    label="Description"
                    multiline
                    rows={4}
                  />
                 <div>
      <h1>Your Page Title</h1>
      <TinyMCEEditor value={content} onChange={handleEditorChange} />
     {/* // Render other components or elements  */}
    </div>


                </Stack>
                <br />
                {/* <Button onClick={submitForm} variant="outlained" mt={2}>
                Submit
              </Button> */}
                <Button type="submit" variant="outlained" color="primary">
                  Submit
                </Button>
              </BaseCard>
            </Grid>


          </Grid>
        </form>
      </FullLayout>
    </ThemeProvider>
  );
}

export default Add