/**
 * 1.   e.target.[name of the input filed].value
 *
 * 2.   use form action and formData in the action handler.formData.get('name of the input field')
 *
 * 3.   controlled component.One per each field. use state on change of the ffield. useful to dynamically handle error
 *
 * 4.   Handle all controlled field on one state object const [formData, setFormData]=useState  ({
 *  name:'',
 *  password:''.
 *  phone:'',
 *  })
 *
 * 5.   uncontrolled using useref.
 * ********/
