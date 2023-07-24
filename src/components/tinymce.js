import { Editor } from '@tinymce/tinymce-react';
// import 'tinymce/tinymce';
// import 'tinymce/icons/default';
// import 'tinymce/themes/silver';
// import 'tinymce/plugins/paste';
// import 'tinymce/plugins/link';
// import 'tinymce/plugins/image';

// Import any other plugins you need



const TinyMCEEditor = ({ value, onChange }) => {
    return (
      <Editor
        apiKey="c7o0xl06p355u30yd4zvqydd1mllsc5umo41tqkwyhdviiiu" // Replace with your TinyMCE API key
        initialValue={value}
        init={{
          height: 500,
          menubar: false,
          plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount checklist mediaembed casechange export formatpainter pageembed linkchecker a11ychecker tinymcespellchecker permanentpen powerpaste advtable advcode editimage tinycomments tableofcontents footnotes mergetags autocorrect typography inlinecss',
      toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat', // Customize the toolbar buttons
          // Add any other configurations you need
        }}
        onEditorChange={onChange}
      />
    );
  };
  
  export default TinyMCEEditor;
  