import Icon from './Icon';

/** Icon for a way of getting in touch. LinkedIn's logo is not in the icon library, so its "in" mark is text. */
export default function ContactMark({ icon }) {
  return icon === 'linkedin'
    ? <b className="icon in-mark" aria-hidden="true">in</b>
    : <Icon name={icon} />;
}
