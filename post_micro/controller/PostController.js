import { response } from "express";
import prisma from "../config/db.config.js";
import axios from "axios";
class PostController {

    static async index(req, res) {
        try {
            const posts = await prisma.post.findMany({});
          
//method 1
            // let postWithUser = await Promise.all(
            //     posts.map(async (post) => {
            //         const res =await axios.get(`${process.env.AUTH_MICRO_URL}/api/getUser/${post.user_id}`)
            //         return {...post,...res.data,};
            //     }))
            //     console.log(res.data);

           //method 2

             let userIds = [];
            posts.forEach((item) => {
                userIds.push(item.user_id);
            });

            // Fetch users in a single request
            const response = await axios.post(`${process.env.AUTH_MICRO_URL}/api/getUsers`,
                userIds
            );

            const users = {};
            response.data.users.forEach((item) => {
                users[item.id] = item;
            });

            // let postsWithUser = await Promise.all(
            //     posts.map(async (post) => {
            //         const userData = user.users.find((item) => item.id === post.user_id);
            //         return { ...post, user: userData };
            //     })
            // );

            // Method 3

            let postsWithUser = await Promise.all(
                posts.map( (post) => {
                    const user = users[post.user_id];
                    return { ...post, user };
                })
            )
            console.log(response.data);

            return res.json({postsWithUser });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    
    static async store(req, res) {
    try {
        const authUser=req.user;
    const { title, content } = req.body;
    const post=await prisma.post.create({
        data:{
            user_id:authUser.id,
            title,
            content
        }
    });
    return res.json({message:"Post created successfully", post});
    }
    catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
}
}

export default PostController;