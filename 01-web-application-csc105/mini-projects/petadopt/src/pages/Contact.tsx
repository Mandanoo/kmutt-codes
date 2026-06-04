import { useState, type ChangeEvent, type FormEvent } from 'react';
import Button from '../components/Button';

type FormState = {
  name: string;
  email: string;
  message: string;
};

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100';

const Contact = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert('Please fill in all fields.');
      return;
    }

    alert('Message sent!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">Contact Us</h2>

        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-2xl rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] md:p-8"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              className={inputClass}
              name="name"
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              className={inputClass}
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <textarea
            className={`${inputClass} mt-4 h-28 resize-none`}
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
          />

          <Button type="submit" className="mt-4 flex w-full justify-center">
            Send Message
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
