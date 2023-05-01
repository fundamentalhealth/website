import { Contact } from '../components/ContactUsForm';

export type ContactApi = Contact & {
    'g-recaptcha-response': string
}

export const PostToServer = (url: string, data: ContactApi) => {

    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }
    fetch(url, requestOptions)
        .then(response=>response.json())
        .then(data=>{
            alert({data: data})
        })
}