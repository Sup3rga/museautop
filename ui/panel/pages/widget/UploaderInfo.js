import React from 'react';
import Main from "../Main";
import {Spinner} from "@heroui/react";
import {AdminProgress} from "../../../../components/admin/controls/admin-progress";

export default class UploaderInfo extends React.Component{
    constructor(props) {
        super(props);
    }
    render(){
        const {
            open = false, title=null, progression=0,
            withLoader = true, text = null, processText = null,
            nullDisplay=true
        } = this.props;
        return (
            <Main.DialogBox
                open={open}
                title= {title}
                content = {(
                    <div className="ui-container upload-info ui-size-fluid ui-horizontal-center">
                        <div className="ui-container ui-size-fluid wrapping ui-vertical-center">
                            {withLoader ? <Spinner size="md"/> : null}
                            <div className="ui-container wrapping text">
                                {text}
                            </div>
                        </div>
                        {
                            !processText || processText == '' ? null:
                            <div className="ui-container ui-size-fluid wrapping process-text">
                                {processText}
                            </div>
                        }
                        {
                            !nullDisplay && progression <= 0 ? null:
                            <div className="w-full py-[.5em]">
                                <AdminProgress value={progression}/>
                            </div>
                        }
                    </div>
                )}
                buttons = {null}
            />
        )
    }
}