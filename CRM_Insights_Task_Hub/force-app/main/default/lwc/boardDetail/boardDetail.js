import { LightningElement, api, wire } from 'lwc';
import getBoardDetails from '@salesforce/apex/BoardController.getBoardDetails';
import {createRecord} from 'lightning/uiRecordApi';


export default class BoardDetail extends LightningElement {
    @api recordId;

    sections = [];

    @wire(getBoardDetails, { boardId:'$recordId'})
    wiredGetBoardDetails(result){
        if(result.data && result.data.length > 0){
            this.sections = JSON.parse(JSON.stringify(result.data));
        }

        if(result.error){
            console.error('Error occured while fetching data', result.error);
        }
    }
    async addNewItemClickHandler(event){
        let sectionId = event.target.dataset.sectionId;

        const fields = {section__c: sectionId, LikeCount__c: 0};
        const recordInput={apiName: 'Board_section_Item__c', fields};
        const resp = await createRecord(recordInput);
        fields.Id = resp.id;

        let section = this.section.find(a => a.Id == sectionId);
        if(!section?.Board_Section_Item__r){
            section.Board_Section_Items__r =[];
        }
        section.Board_section_Items__r.push(fileds);
    }
}