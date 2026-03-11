cc22-fakebook-api
===
### env guide
PORT=3000   
DATABASE_URL=***   
JWT_SECRET=cc22fakebook

---

### service
|path |method |authen |params |query |body |
|:-- |:-- |:-- |:-- |:-- |:-- |
|/api/auth/login|post|-|-|-| {identity, password}
|/api/auth/register|post|-|-|-| {identity, password}
|/api/auth/login|post|-|-|-| {identity, firstname, lastname, password, confirmPassword}
|/api/auth/me|get|y|-|-|-| 
|/api/auth/post|get|y|-|-|-| 
|/api/auth/post|post|y|-|-|-| 
|/api/auth/me|get|y|-|-| {message, image(file)} 
|/api/post|put|y|:id|-|{message, image(file)}
|/api/post|delete|y|:id|-|-
|/api/comment|post|y|-|-|{message, postId}
|/api/like|post|y|-|-|{postId}
|/api/like|delete|y|:id|-|-
