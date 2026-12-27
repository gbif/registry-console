import React from 'react';
import { mount } from 'enzyme';
import { IntlProvider } from 'react-intl';
import '../../../__mocks__/matchMedia.mock';
import messages from '../../../../public/_translations/en';
import OrganizationForm from './Form';

jest.mock('../../common/MapComponent', () => () => null);

describe('Organization country search', () => {
  let wrapper;

  function renderForm(translations = messages) {
    wrapper = mount(
      <IntlProvider locale="en" messages={translations}>
        <OrganizationForm
          countries={['DK', 'SE', 'IS']}
          languages={[]}
          onSubmit={jest.fn()}
          onCancel={jest.fn()}
        />
      </IntlProvider>
    );
  }

  function search(value) {
    wrapper.find('input#country').simulate('change', { target: { value } });
    const results = document.querySelectorAll('.ant-select-item-option-content');
    return Array.from(results, el => el.textContent);
  }

  afterEach(() => {
    wrapper.unmount();
  });

  it('matches name fragments and complete codes, ignoring case', () => {
    renderForm();
    expect(search('dEn')).toEqual(['Denmark', 'Sweden']);
    expect(search('Swe')).toEqual(['Sweden']);
    expect(search('dk')).toEqual(['Denmark']);
    // Iceland's code is IS, but its name does not contain S.
    expect(search('s')).toEqual(['Sweden']);
  });

  it('searches the translated label shown to the user', () => {
    renderForm({ ...messages, 'country.SE': 'Sverige' });
    expect(search('sver')).toEqual(['Sverige']);
    expect(search('swe')).toEqual([]);
  });
});
