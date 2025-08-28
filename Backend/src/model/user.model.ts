import mongoose, {Schema, model} from 'mongoose';

const userSchema = new Schema({
  username: {type: String, required: true},
  images: [{type:String}],
});

const User = model('User', userSchema);
export default User;