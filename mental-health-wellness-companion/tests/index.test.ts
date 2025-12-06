import { mount } from '@vue/test-utils';
import App from '../src/app'; // Adjust the path as necessary

describe('Mental Health & Wellness Companion', () => {
  it('renders the app component', () => {
    const wrapper = mount(App);
    expect(wrapper.exists()).toBe(true);
  });

  // Add more general tests for core functionalities here
});