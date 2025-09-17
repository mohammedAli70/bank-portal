/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Contact } from './Contact';
import type { Message } from './Message';
import type { Metadata } from './Metadata';
import type { Status } from './Status';
export type Value = {
    messaging_product?: string;
    metadata?: Metadata;
    contacts?: Array<Contact> | null;
    messages?: Array<Message> | null;
    statuses?: Array<Status> | null;
};

