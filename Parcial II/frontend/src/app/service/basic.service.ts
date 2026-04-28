import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";

@Injectable({
providedIn:'root'
})
export class BasicService {

private http=inject(HttpClient);

private baseUrl=
'http://localhost:3000/api/v1';

get(method:string){
return this.http.get(
`${this.baseUrl}/${method}`
);
}

post(
method:string,
data:any
){
return this.http.post(
`${this.baseUrl}/${method}`,
data
);
}

delete(
method:string
){
return this.http.delete(
`${this.baseUrl}/${method}`
);
}

}