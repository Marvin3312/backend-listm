consola de navegador
{
"message": "Error interno del servidor al obtener los mensajes."
}



st:3000
Error al consultar mensajes de la base de datos: RequestError: Invalid column name 'Fecha'.
at handleError (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\mssql\lib\tedious\request.js:384:15)
at Connection.emit (node:events:524:28)
at Connection.emit (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\connection.js:1009:18)
at RequestTokenHandler.onErrorMessage (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\token\handler.js:285:21)
at Readable.<anonymous> (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\token\token-stream-parser.js:19:33)
at Readable.emit (node:events:524:28)
at addChunk (node:internal/streams/readable:561:12)
at readableAddChunkPushObjectMode (node:internal/streams/readable:538:3)
at Readable.push (node:internal/streams/readable:393:5)
at nextAsync (node:internal/streams/from:194:22) {
code: 'EREQUEST',
originalError: Error: Invalid column name 'Fecha'.
at handleError (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\mssql\lib\tedious\request.js:382:19)
at Connection.emit (node:events:524:28)
at Connection.emit (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\connection.js:1009:18)
at RequestTokenHandler.onErrorMessage (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\token\handler.js:285:21)
at Readable.<anonymous> (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\token\token-stream-parser.js:19:33)
at Readable.emit (node:events:524:28)
at addChunk (node:internal/streams/readable:561:12)
at readableAddChunkPushObjectMode (node:internal/streams/readable:538:3)
at Readable.push (node:internal/streams/readable:393:5)
at nextAsync (node:internal/streams/from:194:22) {
info: ErrorMessageToken {
name: 'ERROR',
handlerName: 'onErrorMessage',
number: 207,
state: 1,
class: 16,
message: "Invalid column name 'Fecha'.",
serverName: 'VMSQLS2016SP1',
procName: '',
lineNumber: 1
}
},
number: 207,
lineNumber: 1,
state: 1,
class: 16,
serverName: 'VMSQLS2016SP1',
procName: '',
precedingErrors: []
}
Error al consultar mensajes de la base de datos: RequestError: Invalid column name 'Fecha'.
at handleError (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\mssql\lib\tedious\request.js:384:15)
at Connection.emit (node:events:524:28)
at Connection.emit (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\connection.js:1009:18)
at RequestTokenHandler.onErrorMessage (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\token\handler.js:285:21)
at Readable.<anonymous> (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\token\token-stream-parser.js:19:33)
at Readable.emit (node:events:524:28)
at addChunk (node:internal/streams/readable:561:12)
at readableAddChunkPushObjectMode (node:internal/streams/readable:538:3)
at Readable.push (node:internal/streams/readable:393:5)
at nextAsync (node:internal/streams/from:194:22) {
code: 'EREQUEST',
originalError: Error: Invalid column name 'Fecha'.
at handleError (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\mssql\lib\tedious\request.js:382:19)
at Connection.emit (node:events:524:28)
at Connection.emit (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\connection.js:1009:18)
at RequestTokenHandler.onErrorMessage (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\token\handler.js:285:21)
at Readable.<anonymous> (C:\Users\marvi\IdeaProjects\backend-listm\node_modules\tedious\lib\token\token-stream-parser.js:19:33)
at Readable.emit (node:events:524:28)
at addChunk (node:internal/streams/readable:561:12)
at readableAddChunkPushObjectMode (node:internal/streams/readable:538:3)
at Readable.push (node:internal/streams/readable:393:5)
at nextAsync (node:internal/streams/from:194:22) {
info: ErrorMessageToken {
name: 'ERROR',
handlerName: 'onErrorMessage',
number: 207,
state: 1,
class: 16,
message: "Invalid column name 'Fecha'.",
serverName: 'VMSQLS2016SP1',
procName: '',
lineNumber: 1
}
},
number: 207,
lineNumber: 1,
state: 1,
class: 16,
serverName: 'VMSQLS2016SP1',
procName: '',
precedingErrors: []
}
