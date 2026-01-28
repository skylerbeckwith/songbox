import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";


const options = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text", placeholder: "email@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials){
            //check the db for a user with that email
                //if not exists, ask user to create account
            //verify the password via hash comparison
            //return a user object if valid, null if invalid

            }
        })
    ]
}