import {create} from 'zustand'

export const useAuthStore=create((set, get)=>({
    authUser:{name:"Adithya", _id:1234, age:21},
    isLoggedIn: false,
    isLoading:false,

    login(){
        console.log("We just logged in");
        set({isLoggedIn: true, isLoading: true});
    }
}))