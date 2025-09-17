/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Button } from './Button';
import type { ContactMessage } from './ContactMessage';
import type { Error } from './Error';
import type { Image } from './Image';
import type { Interactive } from './Interactive';
import type { Location } from './Location';
import type { Text } from './Text';
export type Message = {
    from?: string;
    id?: string;
    timestamp?: string;
    text?: Text | null;
    image?: Image | null;
    sticker?: Image | null;
    location?: Location | null;
    contacts?: Array<ContactMessage> | null;
    button?: Button | null;
    interactive?: Interactive | null;
    errors?: Array<Error> | null;
    type?: string;
};

