export type Photo={src:string,caption:string}
export type Project={
 id:string,title:string,category:string,description:string,url:string,
 demo:number|null,photos:Photo[]
}
export type Catalog={version:number,projects:Project[]}
