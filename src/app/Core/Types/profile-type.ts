

export type UserProfile = {
        id: number;
        email: string;
        username: string;
        password: string;
        name: {
                firstname: string;
                lastname: string
        };
        phone: string;
        address:{
                city:string;
                street:string;
                zipcode:string;
                number:number;
                geolocation:{
                        lat:string;
                        long:string
                };

        };
}