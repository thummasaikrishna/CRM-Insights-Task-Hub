declare module "@salesforce/apex/BoardController.getBoards" {
  export default function getBoards(): Promise<any>;
}
declare module "@salesforce/apex/BoardController.saveBoard" {
  export default function saveBoard(param: {board: any, sections: any}): Promise<any>;
}
declare module "@salesforce/apex/BoardController.getBoardDetails" {
  export default function getBoardDetails(param: {boardId: any}): Promise<any>;
}
